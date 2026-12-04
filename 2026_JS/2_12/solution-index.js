const { readFileSync } = require("node:fs");

const colors = "roygbv"; // Vzor definující indexy barev (0 až 5)
const program = readFileSync("./input.txt", "utf-8").trim(); // Načtení vstupu a odstranění neviditelného konce řádku

let currentColor = "r"; // Robot vždy začíná na červené
let totalDistance = 0;  // Celková ušlá vzdálenost

for (const targetColor of program) {
    // Zjistíme pozice (0-5) ve vzoru
    const startIdx = colors.indexOf(currentColor);
    const endIdx = colors.indexOf(targetColor);

    // Spočítáme vzdálenost vpřed
    let step = endIdx - startIdx;

    // Pokud je cílová barva za námi nebo stejná, přičteme celé kolečko (6)
    if (step <= 0) {
        step += 6;
    }

    totalDistance += step;
    currentColor = targetColor; // Přesuneme robota na novou barvu
}

console.log("Total distance:", totalDistance);
