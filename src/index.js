import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";

console.log("Webpack is running");

loadHome();

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const contactBtn = document.querySelector("#contact-btn");
const contentDiv = document.querySelector("#content");

homeBtn.addEventListener('click', ()=> {
    contentDiv.innerHTML = "";
    loadHome();
});

menuBtn.addEventListener('click', ()=> {
    contentDiv.innerHTML = "";
    loadMenu();
});

contactBtn.addEventListener('click', ()=> {
    contentDiv.innerHTML = "";
    loadContact();
})