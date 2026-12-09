const params = new URLSearchParams(window.location.search);

const pokemonNumber = Number(params.get("id"));

const pokemon = pokemonList.find(
    (p) => p.num === pokemonNumber
);

const pokemonInfo = document.getElementById("pokemonInfo");
const maxStat = 255;
const maxTotal = 1275



if (pokemon) {
const hpPercentage =
    (pokemon.hp / maxStat) * 100;
const attackPercentage =
    (pokemon.attack / maxStat) * 100;
const defensePercentage =
(pokemon.defense / maxStat) * 100;
const specialAttackPercentage =
(pokemon.specialAttack / maxStat) * 100;
const specialDefensePercentage =
(pokemon.specialDefense / maxStat) * 100;
const speedPercentage =
(pokemon.speed / maxStat) * 100;
const totalPercentage =
(pokemon.total / maxTotal) * 100;
document.body.style.setProperty("--pokemon-color", pokemon.color);
    pokemonInfo.innerHTML = `
    
    <section class="pokemon-header">
        <img id="img"
            src="${pokemon.image}"
            alt="${pokemon.name}"
        >
<div class="back"><a href="Pokemon.html" class="back-button">Back</a></div>
        <p class="pokemon-number">
            #${String(pokemon.num).padStart(3, "0")}
        </p>

        <h1>${pokemon.name}</h1>

        <p class="pokemon-region">
            Region: ${pokemon.region}
        </p>
    </section>

    <div class="pokemon-sections">

        <section class="pokemon-card basic-card">
            <h2>Basic Information</h2>

            <div class="info-grid">
                <div class="info-box">
                    <h3>Type</h3>
                    <p>${pokemon.type}</p>
                </div>

                <div class="info-box">
                    <h3>Ability</h3>
                    <p>${pokemon.ability}</p>
                </div>

                <div class="info-box">
                    <h3>Region</h3>
                    <p>${pokemon.region}</p>
                </div>

                <div class="info-box">
                    <h3>Pokédex Number</h3>
                    <p>#${String(pokemon.num).padStart(3, "0")}</p>
                </div>

            </div>
        </section>

        <section class="pokemon-card physical-card">
            <h2>Physical Information</h2>

            <div class="info-grid">
                <div class="info-box">
                    <h3>Height</h3>
                    <p>${pokemon.height}</p>
                </div>

                <div class="info-box">
                    <h3>Weight</h3>
                    <p>${pokemon.weight}</p>
                </div>
            </div>
        </section>

        <div class="description-stack">
            <section class="pokemon-card description-card weaknesses-card">
                <h2>Pokédex Description</h2>

                <p class="description info-box">
                    ${pokemon.description}
                </p>
            
                <h2>Weaknesses</h2>
                <p Class="info-box">${pokemon.weaknesses}</p>
            </section>
        </div>

        <section class="pokemon-card additional-card">
            <h2>Additional Information</h2>

            <div class="info-grid">
                <div class="info-box">
                    <h3>Category</h3>
                    <p>${pokemon.category}</p>
                </div>

                <div class="info-box">
                    <h3>Generation</h3>
                    <p>${pokemon.generation}</p>
                </div>
            </div>
        </section>

        <section class="pokemon-card stats-card">
            <h2>Base Stats</h2>

            <div class="stat">
                <div class="stat-name">
                    <span>HP</span>
                    <span>${pokemon.hp}</span>
                </div>

                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${hpPercentage}%"></div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-name">
                    <span>Attack</span>
                    <span>${pokemon.attack}</span>
                </div>

                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${attackPercentage}%"></div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-name">
                    <span>Defense</span>
                    <span>${pokemon.defense}</span>
                </div>

                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${defensePercentage}%"></div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-name">
                    <span>Special Attack</span>
                    <span>${pokemon.specialAttack}</span>
                </div>

                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${specialAttackPercentage}%"></div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-name">
                    <span>Special Defense</span>
                    <span>${pokemon.specialDefense}</span>
                </div>

                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${specialDefensePercentage}%"></div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-name">
                    <span>Speed</span>
                    <span>${pokemon.speed}</span>
                </div>

                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${speedPercentage}%"></div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-name">
                    <span>Total</span>
                    <span>${pokemon.total}</span>
                </div>

                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${totalPercentage}%"></div>
                </div>
            </div>

        </section>

    </div>
    `;

} else {

    pokemonInfo.innerHTML = `
        <section class="pokemon-card error">

            <h1>Pokémon not found</h1>

            <p>
                We couldn't find the Pokémon you were looking for.
            </p>

            <a href="Pokemon.html">
                Return to Pokédex
            </a>

        </section>
    `;
}
