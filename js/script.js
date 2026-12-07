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
});

// Skift til produkt billede Sand Beige når der trykkes på Sand Beige knappen
beigeButton.addEventListener("click", function () {
    productImage.src = "img/Produkt/sand-beige.png";
    productImage.alt = "PULSE Core in Sand Beige";
    colorName.textContent = "Sand Beige";
});

// Skift til produkt billede + billedets alt text Military Green når der trykkes på Military Green knappen
greenButton.addEventListener("click", function () {
    productImage.src = "img/Produkt/military-green.png";
    productImage.alt = "PULSE Core in Military Green";
    colorName.textContent = "Military Green";
});