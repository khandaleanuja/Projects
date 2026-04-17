const text = "Hello, I'm Anuja";
let i = 0;

const homeLink = document.querySelector('a[href="#home"]');
const title = document.getElementById("typing-text");

function typing() {

    if (i < text.length) {

        title.innerHTML += text.charAt(i);

        i++;

        setTimeout(typing, 250);
    }

}

function startTyping(){

    title.innerHTML = "";
    i = 0; 

    setTimeout(typing, 13000);
    typing();

}

window.onload = startTyping;

homeLink.addEventListener("click", () => {

    startTyping();

});



const navLinkItems = document.querySelectorAll(".nav-links a");

// click highlight
navLinkItems.forEach(link => {

    link.addEventListener("click", function () {

        navLinkItems.forEach(nav => nav.classList.remove("active"));

        this.classList.add("active");

        navLinksContainer.classList.remove("active");

    });

});


// function to update active link based on URL hash
function updateActiveLink(){

    const currentHash = window.location.hash;

    navLinkItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === currentHash){
            link.classList.add("active");
        }

    });

}


// detect back / forward navigation
window.addEventListener("hashchange", updateActiveLink);


// Back arrow
function goBack() {

    startTyping();

    window.history.back();

}

// Scrolling
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    
    entries.forEach((entry) => {
        
        if (entry.isIntersecting) {
            
            entry.target.classList.add("active");
            
        }
        
    });
    
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    
    revealObserver.observe(element);
    
});

// Theme Toggle Function
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        
        themeToggle.textContent = "☀️";
        localStorage.setItem("theme", "light");

    }
    else{

        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "dark");

    }

});


// Email
(function(){
emailjs.init("JAcNBIJxx19tE9mdI");
})();

document.getElementById("contact-form")
.addEventListener("submit", function(event){

event.preventDefault();

emailjs.sendForm(
"service_o151noh",
"template_ofv588e",
this
)
.then(function(){

alert("Message sent successfully!");
document.getElementById("contact-form").reset();

},
function(error){

alert("Failed to send message");
console.log(error);

});

});

// Service id : service_o151noh
// Template id : template_ofv588e
//  Public key : JAcNBIJxx19tE9mdI

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});