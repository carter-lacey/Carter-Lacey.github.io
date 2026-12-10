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
    },
    {
        name: "Add roomates",
        game: "Sims 4",
        website: "Curse Forage"

    },
    {

       name: "Npc Map locations",
       game: "Stardew Valley",
       website: "Nexus Mods"
    }
];
let modList = []
function createMod (i) {
    return "<p>" + mods[i].name + 
    "-" + mods[i].website + 
    "</p><button onclick = 'addMod (" + i +")' >Add </button>";
}
        
function showMods() {

    let game = document.getElementById("game").value;
    let area = document.getElementById('recommendations');
    area.innerHTML = "";
    for (let i = 0; i < mods.length; i++) {
        if (mods[i].game === game) {
            area.innerHTML += createMod(i);
        }
    }
}
function showList () {
    let list = document.getElementById("modList");
    list.innerHTML = "";

    for (let i = 0; i < modList.length; i++) {
        list.innerHTML += "<li>" + modList[i].name +
        "-" + modList[i].website + 
"<button onclick = 'removeMod'(" + i +") > Remove</button></li>";        
    }
}
        

function addMod (i) {
    if (modList.includes (mods[i])) 
        { alert("This mod is already on your list sily ;)");
            
        } else { 
            modList.push(mods[i]);
        
        }
        showList ();
    }



function RemoveMod(i) { 
if (modList.includes(mods[i])) {
    {
        modList.pop(mods[i]);

    }
}
    showMods ()
    function showList() {
        let list = document.getElementById("modList");
        list.innerHTML = "";
    }}