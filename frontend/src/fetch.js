export const getRandPoke = async () => {
    try {
        const randomID = Math.floor(Math.random() * 250 + 1);
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomID}`);
        const data = await response.json();
        const poke = {name:data.name,type:data.types.map((t) => t.type.name).join(', '), sprite: data.sprites.front_default};
        return {data: poke, error: null};
    }
    catch(error){return { data: null, error }}
    
}
export const postPoke = async(formData) => {
    try {
        const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {method: 'POST',headers: {'Content-Type': 'application/json','accept': 'application/json'},body: JSON.stringify(formData)});
        if(!response.ok) throw new Error('Erm');
        const res = await response.json();
        return { data: res, error: null };
    }
    catch(error) {return { data: null, error }}
}