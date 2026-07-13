const API_URL = "http://127.0.0.1:8000";;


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
<div class="project-card" onclick="openProject('${project.slug}')">

<h3>${project.title}</h3>

<p>${project.description}</p>

</div>

`

})

}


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

const chat=document.getElementById("chat-window")

chat.style.display=
chat.style.display==="flex"?"none":"flex"

if(chat.style.display==="flex"){
showWelcome()
}

}


function showWelcome(){

const messages=document.getElementById("chat-messages")

messages.innerHTML=`
<div class="msg bot-msg">
<div class="avatar">🤖</div>

<div>

<div class="msg-text">
Hi 👋 I can tell you about Dharmesh Jamthe.
</div>

<div class="suggestions">

<button onclick="quickAsk('about you')">About</button>

<button onclick="quickAsk('skills')">Skills</button>

<button onclick="quickAsk('education')">Education</button>

<button onclick="quickAsk('show projects')">Projects</button>

</div>

</div>
</div>
`

}


function quickAsk(text){

document.getElementById("chat-input").value=text
sendMessage()

}


const projects=[

{
name:"Retail ERP System",
desc:"Inventory and purchase management system with barcode scanning.",
img:"images/erp.png",
github:"https://github.com/",
demo:"projects.html"
},

{
name:"Data Analytics Dashboard",
desc:"Power BI dashboard for analyzing retail sales trends.",
img:"images/erp.png",
github:"https://github.com/",
demo:"projects.html"
},

{
name:"Portfolio Website",
desc:"Personal developer portfolio with AI chatbot.",
img:"images/erp.png",
github:"https://github.com/",
demo:"projects.html"
},

{
name:"Barcode Inventory System",
desc:"Track products and stock using barcode scanning.",
img:"images/erp.png",
github:"https://github.com/",
demo:"projects.html"
}

]



async function sendMessage(){


const input=document.getElementById("chat-input")
const messages=document.getElementById("chat-messages")

const text=input.value.trim()

if(!text)return


// USER MESSAGE

const user=document.createElement("div")
user.className="msg user-msg"

user.innerHTML=`
<div class="msg-text">${text}</div>
`

messages.appendChild(user)

input.value=""


const bot=document.createElement("div")
bot.className="msg bot-msg"

messages.appendChild(bot)

messages.scrollTop=messages.scrollHeight


const msg=text.toLowerCase()


// PROJECT CARDS

if(
msg.includes("project") ||
msg.includes("erp") ||
msg.includes("portfolio") ||
msg.includes("dashboard") ||
msg.includes("barcode")
){

function showProjectCards(bot){

let html = `
<div class="avatar">🤖</div>
<div>
<div class="msg-text">Here are Dharmesh's main projects:</div>
`

projects.forEach(p=>{

html += `
<div class="project-card-chat">

<img src="${p.img}" alt="${p.name}">

<div class="project-card-content">

<h4>${p.name}</h4>

<p>${p.desc}</p>

<div class="project-links">
<a href="${p.github}" target="_blank">GitHub</a>
<a href="${p.demo}" class="demo">Demo</a>
</div>

</div>
</div>
`

})

html += `</div>`

bot.innerHTML = html

}


// SKILLS

if(msg.includes("skill") || msg.includes("skills")){

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="msg-text">
Technical Skills:<br>
• Python<br>
• JavaScript<br>
• HTML<br>
• CSS<br>
• FastAPI<br>
• Supabase<br>
</div>
`

return
}


// EDUCATION

if(msg.includes("education")){

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="msg-text">
Dharmesh Jamthe is currently pursuing B.Tech from SAGE University and completed Higher Secondary with PCM.
</div>
`

return
}


// ABOUT

if(msg.includes("about") || msg.includes("yourself")){

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="msg-text">
Dharmesh Jamthe is a B.Tech student and developer interested in web development, data analytics and building software projects.
</div>
`

return
}

// NAME

if(msg.includes("name")){

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="msg-text">
My name is Dharmesh Jamthe.
</div>
`

return
}


// ABOUT

if(
msg.includes("about") ||
msg.includes("yourself") ||
msg.includes("introduce")
){

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="msg-text">
Dharmesh Jamthe is a B.Tech 3rd year student at SAGE University. 
He has completed the Google Data Analytics Professional Certificate 
and works on web development, data analytics and software development projects.
</div>
`

return
}


// EDUCATION

if(msg.includes("education")){

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="msg-text">
Dharmesh Jamthe is currently pursuing B.Tech from SAGE University.
He completed Higher Secondary education with PCM.
He also completed the Google Data Analytics Professional Certificate.
</div>
`

return
}


// SKILLS

if(msg.includes("skill")){

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="msg-text">
Technical Skills:<br>
• Python<br>
• JavaScript<br>
• HTML & CSS<br>
• FastAPI<br>
• Supabase<br>
• REST APIs<br><br>

Data Skills:<br>
• Data Analysis<br>
• Data Visualization<br>
• Data Cleaning
</div>
`

return
}



// BOT THINKING

bot.innerHTML=`
<div class="avatar">🤖</div>
<div class="typing">
<span></span>
<span></span>
<span></span>
</div>
`


try{

const res=await fetch("http://127.0.0.1:8000/chat",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
message:text
})

})

const data=await res.json()

const avatar=document.createElement("div")
avatar.className="avatar"
avatar.innerText="🤖"

const textBox=document.createElement("div")
textBox.className="msg-text"

bot.innerHTML=""
bot.appendChild(avatar)
bot.appendChild(textBox)

const cleanText=data.reply
.replace(/\*\*/g,"")
.replace(/\*/g,"")
.replace(/–/g,"\n• ")
.replace(/- /g,"\n• ")

let i=0

function typeEffect(){

textBox.innerHTML=
cleanText.slice(0,i) +
'<span class="typing-cursor">|</span>'

i++

if(i<cleanText.length){

setTimeout(typeEffect,10)

}else{

textBox.innerHTML=cleanText

}

messages.scrollTop=messages.scrollHeight

}

typeEffect()

}catch(error){

bot.innerHTML=`<div class="msg-text">Server error</div>`

}

}   // sendMessage() close

function filterProjects(type){

const cards=document.querySelectorAll(".project-card")

cards.forEach(card=>{

if(type==="all"){
card.style.display="block"
}
else if(card.dataset.type===type){
card.style.display="block"
}
else{
card.style.display="none"
}

})

}

}
// ==========================
// 3D AVATAR SYSTEM
// ==========================

import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import { GLTFLoader } from "https://unpkg.com/three@0.160.0/examples/jsm/loaders/GLTFLoader.js";

if(document.getElementById("avatarCanvas")){

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
60,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.set(0,1.6,3);

const renderer = new THREE.WebGLRenderer({
canvas:document.getElementById("avatarCanvas"),
alpha:true,
antialias:true
});

renderer.setSize(window.innerWidth,window.innerHeight);

const light = new THREE.DirectionalLight(0xffffff,2);
light.position.set(2,5,5);
scene.add(light);

const loader = new GLTFLoader();

let avatar;

loader.load("assets/avatar.glb",

(gltf)=>{

avatar = gltf.scene;

avatar.scale.set(1.5,1.5,1.5);

avatar.position.set(0,-1,0);

scene.add(avatar);

},

undefined,

(error)=>{

console.error(error);

}

);

function animate(){

requestAnimationFrame(animate);

if(avatar){
avatar.rotation.y += 0.002;
}

renderer.render(scene,camera);

}

animate();

}
window.addEventListener("scroll",()=>{

const scrollY = window.scrollY;

if(avatar){

avatar.rotation.y = scrollY * 0.002;
avatar.position.y = -1 - scrollY * 0.001;

const scale = 1.6 - scrollY * 0.0005;
avatar.scale.set(scale,scale,scale);

}

});