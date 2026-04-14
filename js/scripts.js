const API_URL = "https://pokeapi.co/api/v2/pokemon";
const pokemonImage = document.querySelector(".pokemon__image");
const pokemonName = document.querySelector(".pokemon__name");
const pokemonNumber = document.querySelector(".pokemon__number");
const form = document.getElementById("form");
const input = document.querySelector("#search");
const btnPrev = document.querySelector(".btn__prev");
const btnNext = document.querySelector(".btn__next");
const image = 'sprites.versions["generation-v"]["black-white"]';

let searchPokemon = 800;

const fetchData = async (pokemon) => {
  const response = await fetch(`${API_URL}/${pokemon}`);
  const data = await response.json();

  console.log(data);
  return data;
};

const renderPokemon = async (pokemon) => {
  const data = await fetchData(pokemon);
  console.log(data);
  
  if (data) {
    if(data){
     
    }
    pokemonImage.src =
      data["sprites"]["versions"]["generation-v"]["black-white"]["animated"][
        "front_default"
      ]? ["sprites"]["versions"]["generation-v"]["black-white"]["animated"][
        "front_default"]
        : data.sprites.versions["generation-v"]["black-white"].front_default;

    pokemonNumber.innerHTML = data.id;
    pokemonName.innerHTML = data.name;
    searchPokemon = data.id;
    input.value = "";
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // console.log(input.value);
  renderPokemon(input.value.toLowerCase());
});

btnPrev.addEventListener("click", (event) => {
  event.preventDefault();

  if(searchPokemon >1) {
    searchPokemon -= 1;
    renderPokemon(searchPokemon);
  }
});

btnNext.addEventListener("click", (event) => {
  event.preventDefault();

  searchPokemon += 1;
  renderPokemon(searchPokemon);

});
renderPokemon(searchPokemon);
