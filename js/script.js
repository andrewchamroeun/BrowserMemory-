// Get HTML elements
let creatureInput = document.getElementById("creatureInput");
let saveButton = document.getElementById("saveButton");
let loadButton = document.getElementById("loadButton");
let clearButton = document.getElementById("clearButton");
let message = document.getElementById("message");

// Storage key
const STORAGE_KEY = "favoriteCreature";

// Save the creature
saveButton.addEventListener("click", function() {
    let creature = creatureInput.value.trim();

    if (creature === "") {
        message.textContent = "Please enter a creature first.";
    } else {
        localStorage.setItem(STORAGE_KEY, creature);
        message.textContent = "Your creature has been saved!";
    }
});

// Load the saved creature
loadButton.addEventListener("click", function() {
    let savedCreature = localStorage.getItem(STORAGE_KEY);

    if (savedCreature === null) {
        message.textContent = "No saved creature was found.";
    } else {
        creatureInput.value = savedCreature;
        message.textContent = "Your creature has been loaded!";
    }
});

// Remove the saved creature
clearButton.addEventListener("click", function() {
    localStorage.removeItem(STORAGE_KEY);
    creatureInput.value = "";
    message.textContent = "Your saved creature has been cleared!";
});

// Automatically restore the saved creature when the page loads
// The defer attribute in index.html ensures the HTML is parsed first.
let savedCreature = localStorage.getItem(STORAGE_KEY);

if (savedCreature !== null) {
    creatureInput.value = savedCreature;
    message.textContent = "Your saved creature was restored!";
}
