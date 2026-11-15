// JavaScript portofolio

// 1. Daftar keahlian
const skills = [
    "HTML",
    "CSS",
    "Git dan GitHub",
    "Desain poster dengan Canva"
];

skills.push("JavaScript");

console.log(`Jumlah keahlian: ${skills.length}`);
console.log(`Keahlian pertama: ${skills[0]}`);

for (const skill of skills) {
    console.log(skill);
}