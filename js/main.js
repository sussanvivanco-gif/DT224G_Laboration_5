"use strict";
/*
* Laboration 5 - Studentkortsgenerator
* Namn: Sussan Castro Vivanco
*/

// Hämta element från DOM
const form = document.querySelector("#studentform");
const clearButton = document.querySelector("#clear");

const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const fontSelect = document.querySelector("#font");

const previewFullname = document.querySelector("#previewfullname");
const previewEmail = document.querySelector("#previewemail");
const previewPhone = document.querySelector("#previewphone");

const errorList = document.querySelector("#errorlist");
const historySection = document.querySelector("#history");
const deleteHistoryButton = document.querySelector("#delete");

// Array som används för felmeddelanden
let errors = [];

//Skapar en function.


/*function onSubmit()*/
form.addEventListener("submit", function(event) {
    event.preventDefault();

    //När felmeddelande är återställd samt återställd border
    errors = [];
    
    fullnameInput.style.border = "1px solid #ccc";
    emailInput.style.border = "1px solid #ccc";
    phoneInput.style.border = "1px solid #ccc";

    //Läs in värde från formulär
    //Array för felmeddelande
    if(fullnameInput.value === "") {
        errors.push("Ange ditt fullständiga namn");
        fullnameInput.style.border = "2px solid red";
    }

    if(emailInput.value === ""){
    errors.push("Ange din e-postadress");
    emailInput.style.border = "2px solid red";
    }

    if(phoneInput.value === ""){
    errors.push("Ange ditt telefonnummer");
    phoneInput.style.border = "2px solid red";
    }

    // Lägger till felmeddelande som lista
    errors.forEach(error =>{
    const LiEl = document.createElement("li");
    const textNode =document.createTextNode(error);

    LiEl.appendChild(textNode);
    errorList.appendChild(LiEl);
    });

    //Nytt
    const history = {
        fullname: fullnameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        font: fontSelect.value
    }

    const historyJSON = JSON.stringify(history);

    localStorage.setItem("history", historyJSON);

    saveHistory();
})


// Array som innehåller sparade studentkort
let history = [];

/**
* Validerar formulärets inmatning.
* @returns {boolean}
*/
function validateForm() {
// Kontrollera formulärets obligatoriska fält

// Visa eventuella felmeddelandens

// Returnera resultatet (true eller false) av valideringen
}


/**
* Visar felmeddelanden på sidan.
*/
function displayErrors() {
// Rensa tidigare felmeddelanden

// Skriv ut aktuella felmeddelanden till DOM
}


/**
* Skapar ett studentkort och visar det på sidan.
*/
function createStudentCard() {
// Hämta information från formuläret

// Uppdatera studentkortet

// Lägg till studentkortet i historiken

// Spara och uppdatera historiken
}


/**
* Sparar historiken i localStorage.
*/
function saveHistory() {
    // Spara history i localStorage

    const historyJSON = localStorage.getItem("history");
    console.log(historyJSON);

    const history = JSON.parse(historyJSON);

    if (history === null) {
        return;
    }

    historySection.textContent = `
        Namn: ${history.fullname}
        E-post: ${history.email}
        Telefon: ${history.phone}
        Typsnitt: ${history.font}
    `;
}

 saveHistory();

 /*historySection.innerHTML = "";

const nameP = document.createElement("p");
nameP.textContent = `Namn: ${history.fullname}`;

const emailP = document.createElement("p");
emailP.textContent = `E-post: ${history.email}`;

const phoneP = document.createElement("p");
phoneP.textContent = `Telefon: ${history.phone}`;

const fontP = document.createElement("p");
fontP.textContent = `Typsnitt: ${history.font}`;

historySection.appendChild(nameP);
historySection.appendChild(emailP);
historySection.appendChild(phoneP);
historySection.appendChild(fontP);*/


/**
* Läser in tidigare historik från localStorage.
*/
function loadHistory() {
// Hämta eventuell sparad historik

// Uppdatera history
}


/**
* Visar historiken på sidan.
*/
function renderHistory() {
// Rensa tidigare visad historik

// Skriv ut innehållet i history till DOM
}


/**
* Rensar formulär, aktuellt studentkort och felmeddelanden.
*/
function clearForm() {
// Återställ formulär och studentkort

// Rensa eventuella felmeddelanden
}


/**
* Raderar hela historiken.
*/
function deleteHistory() {
// Radera sparad historik

// Uppdatera history och visningen på sidan
}


// Eventlyssnare
//Genererar studentkort
/*form.addEventListener("submit", onSubmit);*/

//Rensa
//--- gör synlig senare clearButton.addEventListenter("click", historySection);

//Rensa historik
//--- gör synlig senare deleteHistoryButton.addEventListener("click", historySection);

// När formuläret skickas:
// - validera inmatningen
// - skapa studentkort om valideringen lyckas


// När användaren klickar på "Rensa"


// När användaren klickar på "Radera historik"


// När sidan laddas:
// - läs in och visa eventuell tidigare historik 