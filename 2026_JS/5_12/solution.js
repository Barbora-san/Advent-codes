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

const reachable = new Set([0]); //pole s funkcí set proti duplikátům

for (const b1 of buttons) {
    const v1 = press(0, b1);
    reachable.add(v1);

    for (const b2 of buttons) {
        const v2 = press(v1, b2);
        reachable.add(v2);

        for (const b3 of buttons) {
            const v3 = press(v2, b3);
            reachable.add(v3);
        }
    }
}

let totalSum = 0;
for (const num of reachable) {
    totalSum += num;
}

console.log("Total sum:", totalSum);
