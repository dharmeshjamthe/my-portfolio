const API_URL = "http://127.0.0.1:8001";


// ==========================
// LOAD PROJECTS
// ==========================

async function loadProjects(){

const res = await fetch("http://127.0.0.1:8001/projects")

const data = await res.json()

const container = document.getElementById("projects-container")

container.innerHTML=""

data.forEach(project=>{

container.innerHTML += `

<div class="project-card">

<h3>${project.title}</h3>

<p>${project.description}</p>

</div>

`

})

}

loadProjects()


// ==========================
// CONTACT FORM
// ==========================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        try {

            await fetch(`${API_URL}/contact`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name,
                    email,
                    message
                })

            });

            alert("Message sent successfully");

            form.reset();

        } catch (error) {

            console.error("Error sending message:", error);

        }

    });

}

function openProject(project){

const title=document.getElementById("project-title")
const desc=document.getElementById("project-description")
const img=document.getElementById("project-image")

if(project==="erp"){

title.innerText="Retail ERP System"

desc.innerText="Retail shop management system with purchase entry, barcode scanning and stock tracking."

img.src="images/erp.jpg"

}

if(project==="gold"){

title.innerText="Gold Price Dashboard"

desc.innerText="Power BI dashboard to analyze gold and silver price trends."

img.src="images/gold.jpg"

}

if(project==="chatbot"){

title.innerText="AI Chatbot"

desc.innerText="Machine learning chatbot that answers user queries."

img.src="images/chatbot.jpg"

}

if(project==="portfolio"){

title.innerText="Portfolio Website"

desc.innerText="Modern responsive developer portfolio built using HTML, CSS and JavaScript."

img.src="images/portfolio.jpg"

}

document.getElementById("project-modal").style.display="block"

}

function closeProject(){

document.getElementById("project-modal").style.display="none"

}