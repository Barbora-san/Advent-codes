const { readFileSync } = require("node:fs");

const program = readFileSync("./input.txt", "utf-8").trim(); // Načtení vstupu a odstranění neviditelného konce řádku

let currentColor = "r"; // Robot vždy začíná na červené
let totalDistance = 0;  // Celková ušlá vzdálenost

// Projdeme program znak po znaku
for (const targetColor of program) {

    // 1. Podíváme se, na jaké barvě robot zrovna stojí
    switch (currentColor) {

        case "r":
            if (targetColor === "o") totalDistance += 1;
            if (targetColor === "y") totalDistance += 2;
            if (targetColor === "g") totalDistance += 3;
            if (targetColor === "b") totalDistance += 4;
            if (targetColor === "v") totalDistance += 5;
            if (targetColor === "r") totalDistance += 6;
            break;

        case "o":
            if (targetColor === "y") totalDistance += 1;
            if (targetColor === "g") totalDistance += 2;
            if (targetColor === "b") totalDistance += 3;
            if (targetColor === "v") totalDistance += 4;
            if (targetColor === "r") totalDistance += 5;
            if (targetColor === "o") totalDistance += 6;
            break;

        case "y":
            if (targetColor === "g") totalDistance += 1;
            if (targetColor === "b") totalDistance += 2;
            if (targetColor === "v") totalDistance += 3;
            if (targetColor === "r") totalDistance += 4;
            if (targetColor === "o") totalDistance += 5;
            if (targetColor === "y") totalDistance += 6;
            break;

        case "g":
            if (targetColor === "b") totalDistance += 1;
            if (targetColor === "v") totalDistance += 2;
            if (targetColor === "r") totalDistance += 3;
            if (targetColor === "o") totalDistance += 4;
            if (targetColor === "y") totalDistance += 5;
            if (targetColor === "g") totalDistance += 6;
            break;

        case "b":
            if (targetColor === "v") totalDistance += 1;
            if (targetColor === "r") totalDistance += 2;
            if (targetColor === "o") totalDistance += 3;
            if (targetColor === "y") totalDistance += 4;
            if (targetColor === "g") totalDistance += 5;
            if (targetColor === "b") totalDistance += 6;
            break;

        case "v":
            if (targetColor === "r") totalDistance += 1;
            if (targetColor === "o") totalDistance += 2;
            if (targetColor === "y") totalDistance += 3;
            if (targetColor === "g") totalDistance += 4;
            if (targetColor === "b") totalDistance += 5;
            if (targetColor === "v") totalDistance += 6;
            break;
    }

    // 2. Aktualizujeme aktuální pozici na novou barvu
    currentColor = targetColor;
}

console.log("Total distance:", totalDistance);
