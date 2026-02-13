const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';
let currentPokemonId = 1;
const maxPokemon = 151; // Pokémon de la primera generación

// Elementos del DOM
const pokemonImage = document.getElementById('pokemon-image');
const pokemonName = document.getElementById('pokemon-name');
const pokemonTypes = document.getElementById('pokemon-types');
const pokemonHeight = document.getElementById('pokemon-height');
const pokemonWeight = document.getElementById('pokemon-weight');
const pokemonId = document.getElementById('pokemon-id');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

// Event listeners
btnPrev.addEventListener('click', previousPokemon);
btnNext.addEventListener('click', nextPokemon);

// Función principal para obtener los datos del Pokémon
async function fetchPokemon(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`);
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        const pokemon = await response.json();
        displayPokemon(pokemon);
    } catch (error) {
        console.error('Error al obtener el Pokémon:', error);
        pokemonName.textContent = 'Error al cargar';
    }
}

// Función para mostrar los datos del Pokémon
function displayPokemon(pokemon) {
    // Nombre
    pokemonName.textContent = pokemon.name;
    
    // Imagen
    pokemonImage.src = pokemon.sprites.other['official-artwork'].front_default || 
                      pokemon.sprites.front_default;
    pokemonImage.alt = pokemon.name;
    
    // Tipos
    pokemonTypes.innerHTML = '';
    pokemon.types.forEach(typeInfo => {
        const typeElement = document.createElement('span');
        const typeName = typeInfo.type.name;
        typeElement.className = `type-badge type-${typeName}`;
        typeElement.textContent = typeName;
        pokemonTypes.appendChild(typeElement);
    });
    
    // Altura (convertir a metros)
    const height = (pokemon.height / 10).toFixed(1);
    pokemonHeight.textContent = `${height} m`;
    
    // Peso (convertir a kg)
    const weight = (pokemon.weight / 10).toFixed(1);
    pokemonWeight.textContent = `${weight} kg`;
    
    // ID del Pokémon
    pokemonId.textContent = `Pokémon #${pokemon.id}`;
    
    // Actualizar el ID actual
    currentPokemonId = pokemon.id;
    updateButtonStates();
}

// Función para ir al Pokémon anterior
function previousPokemon() {
    if (currentPokemonId > 1) {
        currentPokemonId--;
        fetchPokemon(currentPokemonId);
    }
}

// Función para ir al siguiente Pokémon
function nextPokemon() {
    if (currentPokemonId < maxPokemon) {
        currentPokemonId++;
        fetchPokemon(currentPokemonId);
    }
}

// Función para actualizar el estado de los botones
function updateButtonStates() {
    btnPrev.disabled = currentPokemonId <= 1;
    btnNext.disabled = currentPokemonId >= maxPokemon;
}

// Cargar el primer Pokémon al iniciar
fetchPokemon(currentPokemonId);