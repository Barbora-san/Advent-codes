const { readFileSync } = require("node:fs");

const input = readFileSync("./input.txt", "utf-8").trim();
const buttons = input.split(/\s+/).map(btn => btn.replace(/[\[\]]/g, ""));

function press(value, btn){
    if (btn == "oct"){ //převod do osmičkové soustavy
        return Number (value.toString(8))
    }
    if (btn == "bksp"){
        return Math.floor(value / 10); //posunem des, čárky smaže poslední číslo
    }
    // tlačítko [*A] - násobení
    if (btn.startsWith("*")) {
        const multiplier = Number(btn.slice(1)); // Vezme číslo za hvězdičkou
        return value * multiplier;
    }

    // tlačítko [/A] - celočíselné dělení zaokrouhlené dolů
    if (btn.startsWith("/")) {
        const divisor = Number(btn.slice(1)); // Vezme číslo za lomítkem
        return Math.floor(value / divisor);
    }

    // tlačítko [A->B] - nahrazení číslic v textu
    if (btn.includes("->")) {
        const [fromStr, toStr] = btn.split("->");
        const newText = String(value).replaceAll(fromStr, toStr);
        return Number(newText);
    }

    //[A] - připojení číslice na konec
    if (value === 0) {
        return Number(btn);
    }
    return Number(String(value) + btn);
}

const visited = new Set([0]); //původní reacheble
const queue = [0];

while (queue.length > 0) {
    const current = queue.shift(); // Vezmeme nejstarší číslo z fronty

    for (const btn of buttons) {
        const nextVal = press(current, btn);

        //bezpečnostní pojistka mikrovlnky-číslo musí mít max. 4 číslice (<= 9999)
        //zároveň ho přidáme jen tehdy, pokud jsme ho ještě nikdy předtím nenašli
        if (nextVal <= 9999 && !visited.has(nextVal)) {
            visited.add(nextVal);
            queue.push(nextVal); //dá další číso na konec fronty
        }
    }
}


let totalSum = 0;
for (const num of visited) {
    totalSum += num;
}

console.log("Total sum:", totalSum);
