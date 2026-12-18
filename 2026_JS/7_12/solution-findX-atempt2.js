const { readFileSync } = require("node:fs");

const input = readFileSync("./input.txt", "utf-8").trim();
const lines = input.split(/\r?\n/);
/*Tak po několika hodinách matematiky a různých výpisů...jsem asi přišla na to jak spočítat danou pozici...
moje volba tu padla na gausovu eliminaci, a heureka..našla jsem X, doufám že už je to správné řešení a ne jen náhoda..ale rule no#1 if it works don`t touch it*/
// body očíslovat: name -> index (0, 1, 2, ...)
const nodeIndex = new Map();
function getId(name) {
    if (!nodeIndex.has(name)) {
        nodeIndex.set(name, nodeIndex.size);
    }
    return nodeIndex.get(name);
}

// Rovnice ukládám ve tvaru:
// coeffs: Map<id, váha>, rhsX: pravá strana pro X, rhsY: pravá strana pro Y
const equations = [];

for (const line of lines) {
    if (!line) continue;

    if (line.includes(" is at ")) {
        const [name, coordsPart] = line.split(" is at ");
        const [x, y] = coordsPart.split(",").map(Number);
        const coeffs = new Map([[getId(name), 1]]);
        // 1 * name = x (a pro druhou souřadnici y)
        equations.push({ coeffs, rhsX: x, rhsY: y });
    } else if (line.includes(" from ")) {
        const [leftPart, source] = line.split(" from ");
        const [name, , offsetPart] = leftPart.split(" ");
        const [dx, dy] = offsetPart.split(",").map(Number);
        // name - source = dx (resp. dy)
        const idA = getId(name);
        const idB = getId(source);
        const coeffs = new Map();
        coeffs.set(idA, (coeffs.get(idA) || 0) + 1);
        coeffs.set(idB, (coeffs.get(idB) || 0) - 1);
        equations.push({ coeffs, rhsX: dx, rhsY: dy });
    } else if (line.includes(" between ")) {
        const [name, rightPart] = line.split(" is between ");
        const [a, b] = rightPart.split(" and ");
        // 2 * name - a - b = 0
        const idM = getId(name);
        const idA = getId(a);
        const idB = getId(b);
        const coeffs = new Map();
        coeffs.set(idM, (coeffs.get(idM) || 0) + 2);
        coeffs.set(idA, (coeffs.get(idA) || 0) - 1);
        coeffs.set(idB, (coeffs.get(idB) || 0) - 1);
        equations.push({ coeffs, rhsX: 0, rhsY: 0 });
    }
}

const n = nodeIndex.size;
console.log(`Počet bodů: ${n}, počet rovnic: ${equations.length}`);

// Gaussova eliminace
function solve(rhsKey) {
    // Naklonuju rovnice pro bezpečnou eliminaci
    const rows = equations.map((eq) => ({
        coeffs: new Map(eq.coeffs),
        rhs: eq[rhsKey],
    }));

    const pivotRowForCol = new Map();

    for (let r = 0; r < rows.length; r++) {
        const row = rows[r];

        // Odstraním téměř nulové koeficienty
        for (const [col, val] of row.coeffs.entries()) {
            if (Math.abs(val) < 1e-9) row.coeffs.delete(col);
        }
        if (row.coeffs.size === 0) continue;

        // Vezmu první dostupnou proměnnou jako pivot
        const pivotCol = row.coeffs.keys().next().value;
        const pivotVal = row.coeffs.get(pivotCol);

        // Vydělím celý řádek, ať má pivot hodnotu 1
        for (const [col, val] of row.coeffs.entries()) {
            row.coeffs.set(col, val / pivotVal);
        }
        row.rhs /= pivotVal;

        pivotRowForCol.set(pivotCol, r);

        // Vynuluju tento sloupec ve všech ostatních rovnicích
        for (let other = 0; other < rows.length; other++) {
            if (other === r) continue;
            const otherRow = rows[other];
            if (!otherRow.coeffs.has(pivotCol)) continue;

            const factor = otherRow.coeffs.get(pivotCol);
            otherRow.coeffs.delete(pivotCol);

            for (const [col, val] of row.coeffs.entries()) {
                if (col === pivotCol) continue;
                const next = (otherRow.coeffs.get(col) || 0) - factor * val;
                if (Math.abs(next) < 1e-9) {
                    otherRow.coeffs.delete(col);
                } else {
                    otherRow.coeffs.set(col, next);
                }
            }
            otherRow.rhs -= factor * row.rhs;
        }
    }

    // Z řádků, které mají jen jednu neznámou vyčtu výsledky
    const result = new Map();
    for (const row of rows) {
        if (row.coeffs.size === 1) {
            const [col, val] = row.coeffs.entries().next().value;
            if (Math.abs(val - 1) < 1e-9) {
                result.set(col, row.rhs);
            }
        }
    }
    return result;
}

const solX = solve("rhsX");
const solY = solve("rhsY");

const xId = nodeIndex.get("X");
if (solX.has(xId) && solY.has(xId)) {
    console.log(`X: ${Math.round(solX.get(xId))},${Math.round(solY.get(xId))}`);
} else {
    console.log("X se nepodařilo vyřešit.");
}
