console.log("Script virker");

const popup= document.getElementById("popup");
const popupKnap= document.getElementById("komigang-btn");
const lukPopup=document.querySelector(".luk-popup");

popupKnap.addEventListener("click", ()=>{
    popup.style.display="flex";
});

lukPopup.addEventListener("click", ()=>{
    popup.style.display="none";


});

popup.addEventListener("click", function(event) {

    if (event.target === popup) {
        popup.style.display = "none";
    }

});


// Find hamburgerikon og menu
const menuIkon = document.getElementById("menu-ikon");
const menu = document.getElementById("menu");

// Åbn og luk menuen
menuIkon.addEventListener("click", function() {

    menu.classList.toggle("active");

});