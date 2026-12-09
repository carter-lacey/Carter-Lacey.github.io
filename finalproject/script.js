let mods = [ 
    {
        name: "Stardew Valley Expanded",
        game: "Stardew Valley",
        website: "Nexus Mods"
    },
    {
        name: "More traits in cas",
        game: "Sims 4",
        website: "Curse Forage "
    }
];
let modList = []
function showmods () {
    let game = document.getElementById("game").value;
    let area = document.getElementById('recommendations');
    area.innerHTML = "";
    for (let i = 0; i < mods.length; i++) {
        if (mods[i].game === game) {
            area.innerHTML += createMod (mods[i],i);
        }
    }
}
function createMod (mod,index) {
    return `
    <div class = "mod-card">
        <h3> ${mod.name}</h3>
        <p> Available on:${mod.website}</p>
        <button onclick = "addMod (${index})">
            Add to refrence list 
        </button>


    </div>
    `;
}
function addMod (index) {
    let mod = mods[index];
    if (modList.includes (mod)) 
        { document.getElementById("feedback").textContent =
            " Ooop This mod is already on your list! ;) ";
        } else { 
            modList.push(mod);
            document.getElementById("feedback").textContent = mod.name = "was added! <3";
        
        }
        showList ();

}
function showList () {
    let list = document.getElementById("modList");
    list.innerHTML = "";
    for (let i = 0; i < modList.length; i++) {
        list.innerHTML += `
        
        <li> 
            ${modList[i].name} - ${modList[i].website}
            <button onclick = "removeMod (${i})">
            Remove 
            
            </button> 
        </li>
        `;
    }
}
    function removeMod (index) {
    modList.splice (index,1); 
     document.getElementById("feedback"). textContent = "Mod removed from your list. :(";
     { 
    }}
     showList ();