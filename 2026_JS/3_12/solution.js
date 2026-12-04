const { readFileSync } = require("node:fs");

// Načtení dat ze souboru
const input = readFileSync("./input.txt", "utf-8").trim();
const grid = input.split(/\r?\n/); //zanky tvořící tabulku které nechápu XD

const rows = grid.length; //výška
const cols = grid[0].length; //šířka

let squareCount = 0;

//1. běh řádků
for (let r = 0; r < rows; r++) {
    //2. sloupce
    for (let c = 0; c < cols; c++) {
        if (grid[r][c] !== "#") continue; //pokud není strom pokračuj dalším řádkem

        for (let dr = 0; dr < rows; dr++) { //dr je posun dolů od0
            for (let dc = 1; dc < cols; dc++) { //dc je posun do leva
                const rightR = r + dr;
                const rightC = c + dc;

                const leftR = r + dc;
                const leftC = c - dr;

                const bottomR = r + dr + dc;
                const bottomC = c + dc - dr;

                if (bottomR >= rows || rightC >= cols || leftC < 0) {
                    continue; // Pokud některý roh vyleze z mapy, tenhle posun přeskočíme
                }
                if (grid[rightR][rightC] === "#" && grid[leftR][leftC] === "#" && grid[bottomR][bottomC] === "#") {
                    squareCount++;
                }
            }
        }
    }
}

    console.log("Total squares:", squareCount);