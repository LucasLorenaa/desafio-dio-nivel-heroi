//Desafio: Classificador de Nível de Herói


// Lista de heróis
let heroes = [
    { heroName: "Darius", xp: 1000 },
    { heroName: "Ryze", xp: 2000 },
    { heroName: "Lissandra", xp: 2500 },
    { heroName: "Shyvana", xp: 4300 },
    { heroName: "Poppy", xp: 6900 },
    { heroName: "Rumble", xp: 7002 },
    { heroName: "Viktor", xp: 9700 },
    { heroName: "Powder", xp: 15000 }
];

//Função de Classificação de Rank
function classifyLevelHero(xp) {
    let levelHero = "";

    if (xp <= 1000) {
        levelHero = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        levelHero = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        levelHero = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        levelHero = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        levelHero = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        levelHero = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        levelHero = "Imortal";
    } else if (xp >= 10001) {
        levelHero = "Radiante";
    }
 return levelHero;
}

// Laço de Repetição
for (let i = 0; i < heroes.length; i++) {
    let hero = heroes[i];
    let levelHero = classifyLevelHero(hero.xp);
    console.log(`O Herói de nome ${hero.heroName} está no nível de ${levelHero}`);
}