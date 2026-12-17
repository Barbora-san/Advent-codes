const { readFileSync } = require("node:fs");

const input = readFileSync("./input.txt", "utf-8").trim();
const lines = input.split(/\r?\n/);

const known = new Map();
const rules = new Map();

for (const line of lines) {
    if (!line) continue;

    if (line.includes(" is at ")) {
        const [name, coordsPart] = line.split(" is at ");
        const [x, y] = coordsPart.split(",").map(Number);
        known.set(name, { x, y });
    } else if (line.includes(" from ")) {
        const [leftPart, source] = line.split(" from ");
        const [name, , offsetPart] = leftPart.split(" ");
        const [dx, dy] = offsetPart.split(",").map(Number);
        rules.set(name, { type: "from", dx, dy, source });
    } else if (line.includes(" between ")) {
        const [name, rightPart] = line.split(" is between ");
        const [a, b] = rightPart.split(" and ");
        rules.set(name, { type: "between", a, b });
    }
}

function getCoords(name) {
    if (known.has(name)) {
        return known.get(name);
    }

    const rule = rules.get(name);
    let coords;

    if (rule.type === "from") {
        const base = getCoords(rule.source);
        coords = {
            x: base.x + rule.dx,
            y: base.y + rule.dy,
        };
    } else if (rule.type === "between") {
        const first = getCoords(rule.a);
        const second = getCoords(rule.b);
        coords = {
            x: (first.x + second.x) / 2,
            y: (first.y + second.y) / 2,
        };
    }

    known.set(name, coords);
    return coords;
}

const shovel = getCoords("SHOVEL");
console.log(`${shovel.x},${shovel.y}`);
