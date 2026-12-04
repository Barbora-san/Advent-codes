const { readFileSync } = require("node:fs");
const readline = require("node:readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

function common(pole, cont) {
    const frequency = new Map();
    for (const item of pole) {
        frequency.set(item, (frequency.get(item) || 0) + 1);
    }

    return Array.from(frequency.entries())
        .sort((a, b) => a[1] - b[1])
        .slice(0, cont)
        .map(record => record[0]);
}

// Načtení dat ze souboru
const input = readFileSync("./input.txt", "utf-8");
const numbers = input.trim().split(/\s+/).map(Number);


readline.question("Počet nejčastějších prvků: ", (odpoved) => {
    const count = Number(odpoved) || 2;
    const vysledek = common(numbers, count);
    console.log("Čísla:", vysledek.join(", "));

    /*let result = 1;
    for (const number of vysledek) {
        result *= number;
    } */

    const result = vysledek.reduce((acc, number) => acc * number, 1);

    console.log("Součin:", result);
    readline.close();
});

