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

const middleLight = Array.from(graph.keys())[0];
console.log("Middle light ID:", middleLight);