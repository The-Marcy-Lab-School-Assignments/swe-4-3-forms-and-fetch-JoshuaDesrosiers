const newElem = (tag) => document.createElement(tag);
const [se,ee] = [document.querySelector('#succ'), document.querySelector('#err')];
export const rendPoke = (pokemonObj) => {
    const pokeLi = document.querySelector('#poke-ul');
    const [li,name,types,sprite] = [newElem('li'), newElem('h3'), newElem('p'), newElem('img')];
    name.textContent = pokemonObj.name;
    types.textContent = pokemonObj.type;
    sprite.src = pokemonObj.sprite;
    sprite.alt = pokemonObj.name;
    li.append(name,sprite, types );
    pokeLi.append(li);
}

export const [rendErr,rendSuccess] = [msg => ee.textContent = msg, msg => se.textContent = msg];
