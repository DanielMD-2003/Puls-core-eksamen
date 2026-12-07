// Henter produktbillede og farvenavn fra HTML
const productImage = document.querySelector("#product-image");
const colorName = document.querySelector("#color-name");

// Henter produktets farveknapper fra HTML
const blackButton = document.querySelector("#black-button");
const beigeButton = document.querySelector("#beige-button");
const greenButton = document.querySelector("#green-button");


// Skift til produkt billede Graphite Black når der trykkes på Graphite Black knappen
blackButton.addEventListener("click", function () {
    productImage.src = "img/Produkt/graphite-black.png";
    productImage.alt = "PULSE Core in Graphite Black";
    colorName.textContent = "Graphite Black";

    // Den grønne ring rundt om farvevælgeren er på blackButton og fravælger de andre
    blackButton.classList.add("selected-color");
    beigeButton.classList.remove("selected-color");
    greenButton.classList.remove("selected-color");
});

// Skift til produkt billede Sand Beige når der trykkes på Sand Beige knappen
beigeButton.addEventListener("click", function () {
    productImage.src = "img/Produkt/sand-beige.png";
    productImage.alt = "PULSE Core in Sand Beige";
    colorName.textContent = "Sand Beige";

     // Den grønne ring rundt om farvevælgeren er på greenbutton og fravælger de andre
    blackButton.classList.remove("selected-color");
    beigeButton.classList.add("selected-color");
    greenButton.classList.remove("selected-color");
});

// Skift til produkt billede + billedets alt text Military Green når der trykkes på Military Green knappen
greenButton.addEventListener("click", function () {
    productImage.src = "img/Produkt/military-green.png";
    productImage.alt = "PULSE Core in Military Green";
    colorName.textContent = "Military Green";

   // Den grønne ring rundt om farvevælgeren er på greenbutton og fravælger de andre
    blackButton.classList.remove("selected-color");
    beigeButton.classList.remove("selected-color");
    greenButton.classList.add("selected-color");
});

// Hent alle aktivitetskort
const activityCards = document.querySelectorAll(".activity-card");

// Gennemgå hvert aktivitetskort
activityCards.forEach(function (card) {

    // Find knappen i det enkelte kort
    const button = card.querySelector(".activity-button");

    // Åbn eller luk kortet ved klik
    button.addEventListener("click", function () {

        card.classList.toggle("open");

    });

});