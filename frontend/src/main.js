import { getRandPoke, postPoke } from './fetch.js';
import { rendPoke, rendErr, rendSuccess } from './dom.js';

const btn = document.querySelector('#new');
const form = document.querySelector('form');
 const newPokemon = new Set();

const RenderPokemon = async () => {
    const pokemon = await getRandPoke();

    if (pokemon.error) {
        rendErr(pokemon.error);
        return;
    }
    rendPoke(pokemon.data);
    rendSuccess(`${pokemon.data.name} was discovered`);
     newPokemon.add(pokemon.data.name.toLowerCase());
};RenderPokemon();
btn.addEventListener('click', _ => RenderPokemon())

form.addEventListener('submit', async(event) => {
    console.log(event);
    event.preventDefault();
    const formData = new FormData(form);
    const formValues = {
        name: formData.get('name'),
        type: formData.get('type'),
        isFavorite: Boolean(formData.get('favorite'))
    }
    const data = await postPoke(formValues);
    if(data.error){
        rendErr(`Error: unable to capture Pokemon. Please try again later`); return
    } else if(!newPokemon.has(formValues.name.toLowerCase())){
        rendErr(`Error: you haven't discovered this Pokemon`); return
    }
    rendSuccess(`${formValues.name} has been captured!`);
    form.reset();
})