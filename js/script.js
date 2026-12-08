
// Tjekker at JavaScript-filen er indlæst korrekt og virker
console.log("Script virker");


// Gemmer hjemmesidens navn i en variabel
const hjemmesideNavn= "SelfBack";


// Finder popup-vinduet
const popup= document.getElementById("popup");

// Finder kom i gang-knappen
const popupKnap= document.getElementById("komigang-btn");

// Finder luk-knappen i popup'en 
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



// Finder hamburgerikonet
const menuIkon = document.getElementById("menuToggle");

// Gemmer menupunkterne i et array
const menuPunkter= [
    "Om SelfBack",
    "Til borgere",
    "Til behandlere",
    "FAQ"
];


// Viser hvert menupunkt i konsollen
for(let i= 0; i < menuPunkter.length; i++) {
    console.log(menuPunkter[i]);
}


// Finder navigationsmenuen
const menu = document.getElementById("navigation");

// Åbner og lukker mobilmenuen ved klik
if (menuIkon && menu) {
    menuIkon.addEventListener("click", function() {
        menu.classList.toggle("active");
  
    // Tjekker om menuen er åben eller lukket 
    if (menu.classList.contains("active")) {
    console.log ("Menuen er åben");
    } else{
    console.log("Menuen er lukket");
}
    });
}

