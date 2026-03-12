from email.mime.text import MIMEText
import sqlite3
import smtplib
from pydantic import BaseModel
from fastapi import FastAPI, Request
from schemas import ContactMessage, Project
from crud import save_message, get_projects, add_project, track_resume_download
from fastapi.middleware.cors import CORSMiddleware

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

    cursor.execute(
        "INSERT INTO contacts(name,email,message) VALUES (?,?,?)",
        (data.name, data.email, data.message)
    )
    conn.commit()

    # EMAIL PART

    sender = "dharmeshjamthe@gmail.com"
    password = "abcd efgh ijkl mnop"

    msg = MIMEText(
        f"New Contact Message\n\nName: {data.name}\nEmail: {data.email}\nMessage: {data.message}"
    )

    msg["Subject"] = "Portfolio Contact Message"
    msg["From"] = sender
    msg["To"] = sender

    server = smtplib.SMTP_SSL("smtp.gmail.com", 465)
    server.login(sender, password)
    server.send_message(msg)
    server.quit()

    return {"message": "Message received"}

@app.get("/messages")
def get_messages():

    cursor.execute("SELECT * FROM contacts ORDER BY id DESC")

    rows = cursor.fetchall()

    data = []

    for row in rows:
        data.append({
            "id": row[0],
            "name": row[1],
            "email": row[2],
            "message": row[3]
        })

    return data