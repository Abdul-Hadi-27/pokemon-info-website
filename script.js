const container=document.querySelector('.container')
const box=document.querySelector('.box')
const inputBox=document.querySelector('.inputBox')
const result=document.querySelector('.result')
const search=document.querySelector('.search')
const random=document.querySelector('.random')
const para=document.querySelector('#para')

async function fetchPokemon(query) {
    try{
        let url;
        if (!isNaN(Number(query))) {
              const id = Number(query);
               if (id < 1 || id > 1025) {
                para.innerHTML = `❌ Please enter an ID between 1 and 1025`;
                result.innerHTML= ""; // clear old data
                return;
            }
            // agar number hai toh id ke hisaab se fetch
           url = `https://pokeapi.co/api/v2/pokemon/${Number(query)}?t=${Date.now()}`;
        } 
         else {
            // agar name hai toh lowercase name se fetch
           url = `https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}?t=${Date.now()}`;
        }
        
const res=await fetch(url)
    
if(!res.ok){
    para.innerHTML=`Pokemon not found ❌`
    return;
}
 
 const data= await res.json();
 console.log(data);
     para.innerHTML = "";
      

    const name=data.name.toUpperCase();
    const id = data.id;
    const img = data.sprites.front_default;
    const types = data.types.map(t => t.type.name).join(", ");
    const abilities = data.abilities.map(a => a.ability.name).join(", ");

    result.innerHTML=`<h2>${name}(#${id})</h2> 
    <img src="${img}" alt="${name}">
    <p><strong>Type:</strong> ${types}</p>
    <p><strong>Abilities:</strong> ${abilities}</p>
    `;    
}
catch(error){
para.innerHTML="Error fetching Pokemon ❌"
}
}







 search.addEventListener('click',function(){
 const query=inputBox.value.trim();
  if(query){   // agar input khaali nahi hai
    fetchPokemon(query);
  }
  else{
    para.innerHTML='Please enter valid name or id'
  }

 })

 inputBox.addEventListener('keypress',function(e){
  if(e.key==="Enter"){
   const query=inputBox.value.trim();
    if(query){
      fetchPokemon(query);
    }
     else{
    para.innerHTML='Please enter valid name or id'
  }


  }
 })
