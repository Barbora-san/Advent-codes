const { readFileSync } = require("node:fs");

//odstraníme VŠECHNY konce řádků a bílé znaky (\s+) -> vznikne jeden kód
const barcode = readFileSync("./input.txt", "utf-8").replace(/\s+/g, "");

//koušíme délku vzoru L od 1 až po celou délku kódu
for (let L = 1; L <= barcode.length; L++) {
    let isValid = true;

    for (let offset = 0; offset < L; offset++) {
        let requiredColor = null;

        for (let i = offset; i < barcode.length; i += L) {
            const char = barcode[i];
            if (char === "?") continue;

            if (requiredColor === null) {
                requiredColor = char;
            } else if (char !== requiredColor) {
                isValid = false;
                break;
            }
        }

        if (!isValid) break;
    }

    // Jakmile najdeme první platné L
    if (isValid) {
        console.log("Total instructions:", L);
        break;
    }
}
