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

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

app = FastAPI()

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

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():

    return {"message": "Portfolio API Running"}


# CONTACT FORM API

@app.post("/contact")

def contact(data: ContactMessage):

    save_message(data)

    return {"status": "message saved"}


# GET PROJECTS

@app.get("/projects")

def projects():

    return get_projects()


# ADD PROJECT

@app.post("/projects")

def create_project(data: Project):

    add_project(data)

    return {"status": "project added"}


# RESUME DOWNLOAD TRACK

@app.post("/resume-download")

def resume_download(request: Request):

    ip = request.client.host

    track_resume_download(ip)

    return {"status": "download tracked"}

from fastapi.responses import FileResponse

from fastapi.responses import FileResponse
import os

@app.get("/download-resume")
def download_resume():

    file_path = os.path.abspath("files/resume.pdf")

    return FileResponse(
        path=file_path,
        filename="Dharmesh_Jamthe_Resume.pdf",
        media_type="application/pdf"
    )
    
class Contact(BaseModel):
    name: str
    email: str
    message: str
@app.post("/contact")
def receive_contact(data: Contact):

    # Save in database
    cursor.execute(
        "INSERT INTO contacts(name,email,message) VALUES (?,?,?)",
        (data.name, data.email, data.message)
    )
    conn.commit()

    # EMAIL SEND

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

@app.get("/messages")
def get_messages():

    response = supabase.table("contact_messages").select("*").order("created_at", desc=True).execute()

    return response.data

# ---------------- CHATBOT API ----------------

class Message(BaseModel):
    message: str


@app.post("/chat")
def chat(msg: Message):

    user = msg.message.lower()

    if "project" in user:
        return {
            "reply": "Dharmesh built a Retail ERP system using FastAPI and Supabase. It manages shop purchases, barcode scanning and stock tracking."
        }

    elif "skills" in user:
        return {
            "reply": "Dharmesh's skills include Python, FastAPI, SQL, Data Analytics, HTML, CSS and JavaScript."
        }

    elif "experience" in user:
        return {
            "reply": "Dharmesh is a 3rd year BTech student at Sage University and has completed the Google Data Analytics certification."
        }

    elif "contact" in user:
        return {
            "reply": "You can contact Dharmesh through the contact form on this portfolio or via LinkedIn."
        }

    elif "resume" in user:
        return {
            "reply": "You can download Dharmesh's resume directly from the resume section of this portfolio."
        }

    else:
        return {
            "reply": "Hi! I am Dharmesh's portfolio assistant. You can ask me about projects, skills, experience or resume."
        }