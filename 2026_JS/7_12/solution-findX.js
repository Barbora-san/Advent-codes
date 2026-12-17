const { readFileSync } = require("node:fs");

/* tak tento soubor je bohužel selhání.
Nejdříve jsem zkusila jen upravit rekurzi jelikož jsem ztratila další uzel hned dva kroky od x.
Pak jsem ukisila projít síť pomocí iterativního průchodu (jít po každé větby dokola a zmapovat je
..a ani to mi nevidefinovalo X. Tudíž tento problém se přesouvá do nového solution souboru.
 */
const input = readFileSync("./input.txt", "utf-8").trim();
const lines = input.split(/\r?\n/);

const known = new Map();
const rules = new Map();
const allRules = [];

function addRule(name, rule) {
    if (!rules.has(name)) rules.set(name, []);
    rules.get(name).push(rule);
    allRules.push({ name, ...rule });
}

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
        addRule(name, { type: "from", dx, dy, source });
    } else if (line.includes(" between ")) {
        const [name, rightPart] = line.split(" is between ");
        const [a, b] = rightPart.split(" and ");
        addRule(name, { type: "between", a, b });
    }
}

/* Původní rekurzivní průchod shora dolů — narazil na slepou větev X -> RWCSRS -> BRPJC
function getCoords(name, visiting = new Set()) {
    if (known.has(name)) {
        return known.get(name);
    }

    if (visiting.has(name)) {
        return null; // ochrana proti cyklu aneb když jdeš jen po poslední pozici , přemažeš si ostatní definice pozice
    }

    const nameRules = rules.get(name);
    if (!nameRules) {
        return null; // slepá ulička ne všechny cesty vedou do říma
    }

    visiting.add(name);

    for (const rule of nameRules) {
        let coords = null;

        if (rule.type === "from") {
            const base = getCoords(rule.source, visiting);
            if (base) {
                coords = {
                    x: base.x + rule.dx,
                    y: base.y + rule.dy,
                };
            }
        } else if (rule.type === "between") {
            const first = getCoords(rule.a, visiting);
            const second = getCoords(rule.b, visiting);
            if (first && second) {
                coords = {
                    x: (first.x + second.x) / 2,
                    y: (first.y + second.y) / 2,
                };
            }
        }

        if (coords) {
            visiting.delete(name);
            known.set(name, coords);
            return coords;
        }
    }

    visiting.delete(name);
    return null;
}
*/

/* vypiš mi kde slepě končí x
console.log("Pravidlo pro X:", rules.get("X"));
console.log("Pravidlo pro RWCSRS:", rules.get("RWCSRS"));

for (const line of lines) {
    if (/\b(X|RWCSRS|BRPJC)\b/.test(line)) {
        console.log("Řádek:", line);
    }
}
*/

// Protože samotná rekurze kouká jen jedním směrem po první platné vazbě,
// zkoušíme dopočítávat všechna pravidla v cyklu, dokud přibývají nové souřadnice
function setIfUnknown(name, coords) {
    if (known.has(name)) return false;
    if (Number.isNaN(coords.x) || Number.isNaN(coords.y)) return false;
    known.set(name, coords);
    return true;
}

let changed = true;
let passes = 0;

while (changed) {
    changed = false;
    passes++;

    for (const rule of allRules) {
        if (rule.type === "from") {
            const target = known.get(rule.name);
            const base = known.get(rule.source);

            if (!target && base) {
                if (setIfUnknown(rule.name, {
                    x: base.x + rule.dx,
                    y: base.y + rule.dy,
                })) {
                    changed = true;
                }
            }

            if (target && !base) {
                if (setIfUnknown(rule.source, {
                    x: target.x - rule.dx,
                    y: target.y - rule.dy,
                })) {
                    changed = true;
                }
            }
        } else if (rule.type === "between") {
            const mid = known.get(rule.name);
            const a = known.get(rule.a);
            const b = known.get(rule.b);

            if (!mid && a && b) {
                if (setIfUnknown(rule.name, {
                    x: (a.x + b.x) / 2,
                    y: (a.y + b.y) / 2,
                })) {
                    changed = true;
                }
            }

            if (mid && a && !b) {
                if (setIfUnknown(rule.b, {
                    x: 2 * mid.x - a.x,
                    y: 2 * mid.y - a.y,
                })) {
                    changed = true;
                }
            }

            if (mid && !a && b) {
                if (setIfUnknown(rule.a, {
                    x: 2 * mid.x - b.x,
                    y: 2 * mid.y - b.y,
                })) {
                    changed = true;
                }
            }
        }
    }
}

console.log(`Hotovo po ${passes} průchodech. Celkem známých bodů: ${known.size}`);

const target = known.get("X");
if (target) {
    console.log(`${target.x},${target.y}`);
} else {
    console.log("X se nepodařilo vyřešit.");
}
