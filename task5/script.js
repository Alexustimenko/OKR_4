const screen = document.getElementById("screen");

const counts = Object.create(null);
const added = new Set();
const result = [];

document.addEventListener("keydown", (e) => {

    if (e.key.length !== 1) return;

    const ch = e.key;

    counts[ch] = (counts[ch] || 0) + 1;


    if (counts[ch] === 2 && !added.has(ch)) {
        added.add(ch);
        result.push(ch);
        screen.textContent = result.join("");
    }
});