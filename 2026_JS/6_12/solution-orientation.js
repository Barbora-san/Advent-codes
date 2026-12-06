const { readFileSync } = require("node:fs");

const input = readFileSync("./input.txt", "utf-8").trim();
const lines = input.split(/\r?\n/);

const graph = new Map();

function addGraph(a, b) {
    if (!graph.has(a)) graph.set(a, new Set());
    if (!graph.has(b)) graph.set(b, new Set());
    graph.get(a).add(b);
    graph.get(b).add(a);
}

for (const line of lines) {
    const [leftPart, rightPart] = line.split("-");
    const node = Number(leftPart);
    const neighbors = rightPart.split(",").map(Number);

    for (const neighbor of neighbors) {
        addGraph(node, neighbor);
    }
}

const fullGraph = new Map(); //uložení mapy
for (const [node, neighbors] of graph.entries()) {
    fullGraph.set(node, new Set(neighbors));
}

while (graph.size > 1) {
    const outerLayer = [];
    for (const [node, neighbors] of graph.entries()) { //hledáme všechna světla na obvodu (2 nebo 3 spojení)
        if (neighbors.size <= 3) {
            outerLayer.push(node);
        }
    }
    for (const node of outerLayer) {
        const neighbors = graph.get(node);
        for (const neighbor of neighbors) {
            graph.get(neighbor).delete(node); // Odpojíme drát od souseda
        }
        graph.delete(node); // Smažeme samotné světlo
    }
}

//výsledek části 1
const middleLight = Array.from(graph.keys())[0];
console.log("Middle light ID:", middleLight);

const N = Math.round(Math.sqrt(fullGraph.size)); //sestavíme mřížku od našeho středu
const mid = Math.floor(N / 2);

const grid = Array.from({ length: N }, () => Array(N).fill(null));
const placed = new Set();

function place(r, c, id) {
    grid[r][c] = id;
    placed.add(id);
}

place(mid, mid, middleLight);//střed

//první vrstva od středu (náš kříž)
const midNeighbors = Array.from(fullGraph.get(middleLight));
const top = midNeighbors[0];
place(mid - 1, mid, top);

//sousedi první vrstvy
const sideNeighbors = [];
for (const nb of midNeighbors) {
    if (nb === top) continue;
    // Pokud má 'nb' společného souseda s 'top' leží vedle něj
    const common = Array.from(fullGraph.get(nb)).filter(x => x !== middleLight && fullGraph.get(top).has(x));
    if (common.length > 0) {
        sideNeighbors.push(nb);
    } else {
        place(mid + 1, mid, nb); // Nemá společný roh -> je naproti (dole)
    }
}

place(mid, mid - 1, sideNeighbors[0]); // Vlevo od středu
place(mid, mid + 1, sideNeighbors[1]); // Vpravo od středu

// Protáhneme hlavní kříž (+), aby sahal od okraje k okraji mřížky
function extendLine(rPrev, cPrev, rCurr, cCurr, dr, dc) {
    let r = rCurr + dr;
    let c = cCurr + dc;
    let prev = grid[rPrev][cPrev];
    let curr = grid[rCurr][cCurr];

    while (r >= 0 && r < N && c >= 0 && c < N) {
        for (const cand of fullGraph.get(curr)) {
            if (!placed.has(cand) && cand !== prev) {
                const sharesCorner = Array.from(fullGraph.get(cand)).some(x => x !== curr && fullGraph.get(prev).has(x));
                if (!sharesCorner) {
                    place(r, c, cand);
                    prev = curr;
                    curr = cand;
                    break;
                }
            }
        }
        r += dr;
        c += dc;
    }
}

extendLine(mid, mid, mid - 1, mid, -1, 0); // Nahoru od středu
extendLine(mid, mid, mid + 1, mid,  1, 0); // Dolů od středu
extendLine(mid, mid, mid, mid - 1,  0, -1); // Doleva od středu
extendLine(mid, mid, mid, mid + 1,  0,  1); // Doprava od středu

//opakujeme postup pro zbylé vrstvy
while (placed.size < fullGraph.size) {
    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
            if (grid[r][c] !== null) continue;

            // Podíváme se, kteří z jeho 4 sousedů na mřížce už jsou položení
            const knownAdjacent = [];
            if (r > 0 && grid[r - 1][c] !== null) knownAdjacent.push(grid[r - 1][c]);
            if (r < N - 1 && grid[r + 1][c] !== null) knownAdjacent.push(grid[r + 1][c]);
            if (c > 0 && grid[r][c - 1] !== null) knownAdjacent.push(grid[r][c - 1]);
            if (c < N - 1 && grid[r][c + 1] !== null) knownAdjacent.push(grid[r][c + 1]);

            // Pokud známe aspoň 2 sousedy tohoto políčka
            if (knownAdjacent.length >= 2) {
                const [n1, n2] = knownAdjacent;
                for (const cand of fullGraph.get(n1)) {
                    if (!placed.has(cand) && fullGraph.get(n2).has(cand)) {
                        place(r, c, cand);
                        break;
                    }
                }
            }
        }
    }
}

//najdeme hlavní souřadnice ID1-3
const localCoords = new Map();
for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
        localCoords.set(grid[r][c], { r, c });
    }
}

//převod naší mřížky do mapy
//ukotvení startovacího bodu
const p1 = localCoords.get(1), p2 = localCoords.get(2), p3 = localCoords.get(3);
const real1 = { x: 47, y: 30 }, real2 = { x: 29, y: 59 }, real3 = { x: 56, y: 35 };

const dr2 = p2.r - p1.r, dc2 = p2.c - p1.c;
const dr3 = p3.r - p1.r, dc3 = p3.c - p1.c;
const dx2 = real2.x - real1.x, dy2 = real2.y - real1.y;
const dx3 = real3.x - real1.x, dy3 = real3.y - real1.y;

//...neb soustava rovnic o dvou neznámých
const det = dr2 * dc3 - dr3 * dc2;
const stepRowX = (dx2 * dc3 - dx3 * dc2) / det;
const stepRowY = (dy2 * dc3 - dy3 * dc2) / det;
const stepColX = (dr2 * dx3 - dr3 * dx2) / det;
const stepColY = (dr2 * dy3 - dr3 * dy2) / det;

//výpočet cíle
const target = localCoords.get(2026);
const finalX = Math.round(real1.x + (target.r - p1.r) * stepRowX + (target.c - p1.c) * stepColX);
const finalY = Math.round(real1.y + (target.r - p1.r) * stepRowY + (target.c - p1.c) * stepColY);

console.log(`Coordinates of 2026: ${finalX},${finalY}`);