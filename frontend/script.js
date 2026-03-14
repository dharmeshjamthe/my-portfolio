const API_URL = "http://127.0.0.1:8001";


// ==========================
// LOAD PROJECTS
// ==========================

async function loadProjects(){

const res = await fetch(`${API_URL}/projects`)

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


// ==========================
// PROJECT MODAL
// ==========================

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
const toggle = document.getElementById("menu-toggle")
const nav = document.getElementById("nav-links")

toggle.addEventListener("click",()=>{
nav.classList.toggle("active")
})

function toggleChat(){

let chat = document.getElementById("chat-window");
let box = document.getElementById("chat-messages");

if(chat.style.display === "flex"){
chat.style.display = "none";
}else{
chat.style.display = "flex";

if(box.innerHTML===""){
box.innerHTML += "<p><b>Bot:</b> Hi! 👋 I'm Dharmesh's AI assistant. Ask me about projects, skills or resume.</p>";
}

}

}


async function sendMessage(){

let input = document.getElementById("chat-input");
let message = input.value;

if(message==="") return;

let box = document.getElementById("chat-messages");

box.innerHTML += "<p><b>You:</b> "+message+"</p>";

input.value="";

let res = await fetch("http://127.0.0.1:8001/chat",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({message:message})

});

let data = await res.json();

box.innerHTML += "<p><b>Bot:</b> "+data.reply+"</p>";

box.scrollTop = box.scrollHeight;

}


// ENTER KEY SEND MESSAGE

document.addEventListener("DOMContentLoaded",()=>{

let input = document.getElementById("chat-input");

if(input){

input.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){
sendMessage();
}

});

}

});


// QUICK BUTTONS

function quickAsk(type){

let box = document.getElementById("chat-messages");

if(type==="projects"){

box.innerHTML += "<p><b>You:</b> My Projects</p>";

box.innerHTML += "<p><b>Bot:</b> I built a Retail ERP system, a Data Analytics Dashboard, and this Portfolio Website.</p>";

box.innerHTML += "<p><b>Bot:</b> Opening projects page...</p>";

setTimeout(()=>{
window.location.href="projects.html";
},2000);

}

if(type==="skills"){

box.innerHTML += "<p><b>You:</b> My Skills</p>";

box.innerHTML += "<p><b>Bot:</b> Python, SQL, Data Analytics, Power BI, HTML, CSS, JavaScript and FastAPI.</p>";

}

if(type==="resume"){

box.innerHTML += "<p><b>You:</b> Download Resume</p>";

box.innerHTML += "<p><b>Bot:</b> Downloading resume...</p>";

window.open("http://127.0.0.1:8001/download-resume");

}

box.scrollTop = box.scrollHeight;

}