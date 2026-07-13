from email.mime.text import MIMEText
import sqlite3
import smtplib
from pydantic import BaseModel
from fastapi import FastAPI, Request
from schemas import ContactMessage, Project
from crud import save_message, get_projects, add_project, track_resume_download
from fastapi.middleware.cors import CORSMiddleware
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from google import genai
from fastapi.responses import FileResponse

load_dotenv()

# ENV variables load
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

# GEMINI KEY load
API_KEY = os.getenv("GEMINI_API_KEY")

print("GEMINI KEY:", API_KEY)

# Gemini client
client = genai.Client(api_key=API_KEY)

# Supabase client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

app = FastAPI()

# ---------------- SQLITE DATABASE ----------------

conn = sqlite3.connect("messages.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS contacts(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
email TEXT,
message TEXT
)
""")

conn.commit()

# ---------------- CORS ----------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- HOME ----------------

@app.get("/")
def home():
    return {"message": "Portfolio API Running"}

# ---------------- CONTACT SAVE (OLD CRUD) ----------------

@app.post("/contact-save")
def contact(data: ContactMessage):
    save_message(data)
    return {"status": "message saved"}

# ---------------- PROJECTS ----------------

@app.get("/projects")
def projects():
    return get_projects()

# ---------------- ADD PROJECT ----------------

@app.post("/projects")
def create_project(data: Project):
    add_project(data)
    return {"status": "project added"}

# ---------------- RESUME DOWNLOAD TRACK ----------------

@app.post("/resume-download")
def resume_download(request: Request):

    ip = request.client.host

    track_resume_download(ip)

    return {"status": "download tracked"}

# ---------------- RESUME DOWNLOAD ----------------

@app.get("/download-resume")
def download_resume():

    file_path = os.path.abspath("files/resume.pdf")

    return FileResponse(
        path=file_path,
        filename="Dharmesh_Jamthe_Resume.pdf",
        media_type="application/pdf"
    )

# ---------------- CONTACT FORM + EMAIL ----------------

class Contact(BaseModel):
    name: str
    email: str
    message: str

@app.post("/contact")
def receive_contact(data: Contact):

    cursor.execute(
        "INSERT INTO contacts(name,email,message) VALUES (?,?,?)",
        (data.name, data.email, data.message)
    )

    conn.commit()

    sender = os.getenv("EMAIL_USER")
    password = os.getenv("EMAIL_PASS")

    subject = "New Portfolio Contact Message"

    body = f"""
New message from portfolio

Name: {data.name}
Email: {data.email}

Message:
{data.message}
"""

    msg = MIMEText(body)

    msg["Subject"] = subject
    msg["From"] = sender
    msg["To"] = sender

    server = smtplib.SMTP_SSL("smtp.gmail.com", 465)
    server.login(sender, password)
    server.sendmail(sender, sender, msg.as_string())
    server.quit()

    return {"message": "Message sent successfully"}

# ---------------- GET MESSAGES (SUPABASE) ----------------

@app.get("/messages")
def get_messages():

    response = supabase.table("contact_messages").select("*").order("created_at", desc=True).execute()

    return response.data

# ---------------- CHATBOT ----------------

class Message(BaseModel):
    message: str

@app.post("/chat")
def chat(msg: Message):

    try:

        prompt = f"""
Respond in this format:

- Use bullet points
- Keep each point on a new line
- Avoid markdown symbols like ** or *
You are an AI assistant for Dharmesh Jamthe's portfolio.

Only answer questions related to Dharmesh's projects.

Projects:

1️⃣ Retail ERP System  
Description: Inventory and purchase management system with barcode scanning.  
Tech Stack: Python, FastAPI, SQL, Barcode Scanner  
Purpose: Helps shops manage stock, purchases and product tracking efficiently.

2️⃣ Data Analytics Dashboard  
Description: Power BI dashboard for analyzing retail sales data.  
Tech Stack: Power BI, SQL, Excel  
Purpose: Visualizes sales trends and business insights.

3️⃣ Portfolio Website  
Description: Personal developer portfolio with AI chatbot.  
Tech Stack: HTML, CSS, JavaScript, FastAPI, Gemini API  
Purpose: Showcases Dharmesh's skills, projects and resume.

4️⃣ Barcode Inventory System  
Description: System to track products and stock using barcode scanning.  
Tech Stack: Python, FastAPI, SQLite  
Purpose: Simplifies product tracking and inventory control.

Rules:
- Only talk about these projects.
- If user asks something unrelated say:
"Please ask about Dharmesh's projects."

User question:
{msg.message}
"""

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return {"reply": response.text}

    except Exception as e:
        return {"reply": str(e)}