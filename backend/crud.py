from database import supabase


# SAVE CONTACT MESSAGE
def save_message(data):

    response = supabase.table("contact_messages").insert({

        "name": data.name,
        "email": data.email,
        "message": data.message

    }).execute()

    return response


# GET ALL PROJECTS
def get_projects():

    response = supabase.table("projects").select("*").execute()

    return response.data


# ADD NEW PROJECT
def add_project(data):

    response = supabase.table("projects").insert({

        "title": data.title,
        "description": data.description,
        "tech_stack": data.tech_stack,
        "github_link": data.github_link,
        "demo_link": data.demo_link,
        "image": data.image

    }).execute()

    return response


# TRACK RESUME DOWNLOAD
def track_resume_download(ip):

    response = supabase.table("resume_downloads").insert({

        "ip_address": ip

    }).execute()

    return response