const { readFileSync } = require("node:fs");

const colors = "roygbv"; // Vzor definující indexy barev (0 až 5)
const program = readFileSync("./input.txt", "utf-8").trim(); // Načtení vstupu a odstranění neviditelného konce řádku

const counts = new Map();
for (const char of program) {
    counts.set(char, (counts.get(char) ||0) + 1 );
}

let currentColor = "r"; // Robot vždy začíná na červené
let totalDistance = 0;  // Celková ušlá vzdálenost

if (counts.has ("r")){
    totalDistance += counts.get ("r")*6;
    counts.delete ("r");
}

while (counts.size > 0){
   const curentIdx = colors.indexOf(currentColor);

   for (let step = 5; step >=1; step--){
       const nextIdx = (curentIdx + step) %6 ;
       const nextColor = colors [nextIdx];

       if (counts.has(nextColor)){
           const count = counts.get(nextColor);

           totalDistance += step + (count - 1) * 6;

           counts.delete(nextColor);
           currentColor = nextColor;
           break;
       }
   }
}
console.log("Total distance:", totalDistance);
