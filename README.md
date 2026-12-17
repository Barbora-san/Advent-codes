<div align="center">

# 🎄 Advent of Code 2026 – Moje cesta (JavaScript)

![AoC 2026](https://img.shields.io/badge/Advent%20of%20Code-2026-brightgreen?style=for-the-badge)
![Stars](https://img.shields.io/badge/Stars-12%20%2F%2024-gold?style=for-the-badge)
![Language](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge)

</div>

Tady jsou moje řešení úloh z [Advent of Code 2026](https://adventofcode.com). Cílem nebylo napsat nejchytřejší jednořádkový „code golf“ na světě, ale **vymyslet vlastní funkční logiku**, pochopit, proč to funguje.

---

## 🛠️ Jak to tu funguje
* **JavaScript:** První pokusy, ladění myšlenek a pochopení algoritmů.

---

## 📅 Přehled úloh

### Den 1: Nejčastější a nejméně častá čísla
* **Myšlenka:** Spočítat výskyty každého čísla do `Map`, seřadit podle četnosti a vybrat požadovaný počet prvků.
* **Co jsem se naučila:** Že `Map` zachová datové typy, jak funguje `.reduce()` na vynásobení výsledků a že otočit řazení v `.sort()` je otázka prohození `a` a `b`.

### Den 2: Robot a barvy (`roygbv`)
* **Myšlenka:** Robot jezdí jen dopředu po opakujícím se vzoru šesti barev. Nejdříve jsem to vyřešila pěkně poctivě přes `switch / case` (6×6 kombinací), pak jsem to zjednodušila přes indexy a zbytek po dělení (`% 6`). V Part 2 už nejdu po řadě, ale vyčerpávám celé skupiny stejných barev (skoky o 6) a pak skáču na tu nejvzdálenější dostupnou barvu.
* **Co jsem se naučila:** Operátor zbytku po dělení (`%`) je super na věci, co se točí v kruhu. A že i delší kód je úplně v pohodě, když mu člověk rozumí.

### Den 3: Počítání čtverců v lese
* **Myšlenka:** Projít 2D mřížku políčko po políčku. V Part 1 stačilo z levého horního rohu zkoušet posun doprava a dolů o délku strany `d`. V Part 2 se čtverce natočily nakřivo, takže přibyl vektorový posun `(dr, dc)` a otočení o 90° pro zbylé rohy.
* **Co jsem se naučila:** Jak pracovat se souřadnicemi v 2D poli a hlídat okraje mapy, aby kód nevypadl ven z mřížky.

### Den 4: Oprava čárových kódů
* **Myšlenka:** Hledám nejmenší délku opakujícího se vzoru `L`, aby se na stejných pozicích nepotkaly dvě různé barvy (otazníky `?` nevadí). V Part 2 stačilo jen spojit všechny řádky do jednoho obřího textu.
* **Co jsem se naučila:** Že když člověk hned napoprvé navrhne čistou logiku pro jeden řádek, druhá část úlohy je pak otázkou úpravy pár slovíček 😎. Také jsem zjistila, že přesně tyto dva algoritmy využívají procesory pro výpočetní výkon.

### Den 5: Chytrá mikrovlnka
* **Myšlenka:** Hledám součet všech unikátních čísel, která lze získat nejvýše 3 stisky tlačítek (jejich funkce se mění podle vstupu). V rozšířené variantě mám stejná tlačítka, ale počet stisků není omezený – limituje mě jen čtyřmístný displej mikrovlnky.
* **Co jsem se naučila:** Že spoléhat se na to, že jde jen o malý počet kombinací, není udržitelné a vede to k záseku ve chvíli, kdy přestane platit limit 3 stisků.

### Den 6: Cibulová světýlka
* **Myšlenka:** Rozmotávám zamotaný řetěz do pravidelné čtvercové mřížky podle toho, která světýlka spolu sousedí. Prvně „loupáním“ obvodů hledám střed a poté pomocí kotevních bodů zjišťuji správné otočení a souřadnice.
* **Co jsem se naučila:** Orientovat se v prostorovém uspořádání pomocí matematických výpočtů a postupně rozdělit a zase poskládat složitý problém.

### Den 7: Co není v hlavě musí být v souřadnicích
* **Myšlenka:**Měli jsem si sebou vzít určitý předmět, ale zapomněli ho. Naštěstí náš backub má souřadnice jak ho najít. Tudíž budeme skládat spoustu 2D poloh abychom našku naši potřebnou.
* **Co jsem se naučila:**
* 
## ⚠️ Poznámka k souborům
Vstupní data (`input.txt`) a texty zadání tu nejsou (jsou v `.gitignore`), aby se dodržela pravidla Advent of Code. Kód si ale klidně projdi!
