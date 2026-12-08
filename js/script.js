console.log("Script virker");


// Finder popup-vinduet
const popup= document.getElementById("popup");

// Finder kom i gang-knap
const popupKnap= document.getElementById("komigang-btn");

// Finder luk-knap (x) i popup'en 
const lukPopup=document.querySelector(".luk-popup");


// Viser popup'en når brugeren klikker på kom i gang-knap
popupKnap.addEventListener("click", ()=>{
    popup.style.display="flex";
});

// Skjuler popup'en når brugeren klikker på krydset
lukPopup.addEventListener("click", ()=>{
    popup.style.display="none";


});


// Lukker popup'en hvis brugeren klikker på baggrunden
popup.addEventListener("click", function(event){
    
    if (event.target=== popup){
        popup.style.display="none";
    }
});


// Finder hamburgerikon i mobilmenuen
const menuIkon= document.getElementById("meni-ikon");

// Finder navigationsmenuen
const menu= document-getElementById("menu");

// Åbner og lukker mobilmenuen ved klik
menuIkon.addEventListener("click", function(){
    menu.classList.toggle("active");
});

