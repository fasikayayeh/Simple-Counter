// Counter elements
const countLabel = document.getElementById("countLabel");
const btnIncrement = document.getElementById("btnIncrement");
const btnDecrement = document.getElementById("btnDecrement");
const btnReset = document.getElementById("btnReset");

// Initial count
let count = 0;

// Update the displayed count
function updateCount() {
    countLabel.textContent = count;
}

// Increment button
btnIncrement.onclick = function() {
    count++;
    updateCount();
};

// Decrement button
btnDecrement.onclick = function() {
    count--;
    updateCount();
};

// Reset button
btnReset.onclick = function() {
    count = 0;
    updateCount();
};
