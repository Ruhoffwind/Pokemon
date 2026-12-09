
const container = document.getElementById("Pokemon");


if (container) {
    pokemonList.forEach((pokemon) => {

        const card = document.createElement("div");

        card.className = "pokemon-card";
        card.style.backgroundColor = pokemon.color;
        card.innerHTML = `
            <h2>#${pokemon.num} ${pokemon.name}</h2>
            <p><strong>Type:</strong> ${pokemon.type}</p>
            <p><strong>Ability:</strong> ${pokemon.ability}</p>
            <p><strong>Region:</strong> ${pokemon.region}</p>
            <img id="img"
            src="${pokemon.image}"
            alt="${pokemon.name}"
        >
        `;

        card.addEventListener("click", () => {
    window.location.href = `Explain.html?id=${pokemon.num}`;
});

        container.appendChild(card);
    });
}
