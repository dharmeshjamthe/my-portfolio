from pydantic import BaseModel


class ContactMessage(BaseModel):
    name: str
    email: str
    message: str


class Project(BaseModel):
    title: str
    description: str
    tech_stack: str
    github_link: str
    demo_link: str
    image: str