const { readFileSync } = require("node:fs");

const input = readFileSync("./input.txt", "utf-8").trim();
const lines = input.split(/\r?\n/);

let totalInstructions = 0;

for (const barcode of lines) {
    for (let L = 1; L <= barcode.length; L++) {
        let isValid = true;

        // Projdeme každou pozici ve vzoru (od 0 do L - 1)
        for (let offset = 0; offset < L; offset++) {
            let requiredColor = null; // Zatím nevíme, jaká barva na této pozici vzoru musí být

            // Skáčeme po L krocích (offset, offset + L, offset + 2L...)
            for (let i = offset; i < barcode.length; i += L) {
                const char = barcode[i];
                if (char === "?") continue; // Otazník přeskočíme

                if (requiredColor === null) {
                    requiredColor = char; // Našli jsme první pevnou barvu pro tuto pozici vzoru
                } else if (char !== requiredColor) {
                    isValid = false; // Narazili jsme na jinou barvu, než jakou vyžaduje vzor!
                    break;
                }
            }

            if (!isValid) break;
        }

        if (isValid) {
            totalInstructions += L;
            break;
        }
    }
}

console.log("Total instructions:", totalInstructions);
