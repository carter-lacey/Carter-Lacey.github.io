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
    },
    {
        name: "Experimental food",
        game: "Sims 4",
        website: "Curse Forage"

    },
    {

       name: "Valley Mysteries",
       game: "Stardew Valley",
       website: "Curse Forage"
    },
    {
        name: "World Events",
        game: "Cyberpunk-2077",
        website: "Nexus Mods"
    },
    {
        name: "Immersive Vending Machines",
        game: "Cyberpunk-2077",
        website: "Nexus Mods"
    },
    {
        name: "Cinematic",
        game: "World-of-Warcraft",
        website: "Curse Forage"
    },
    {
        name: "FtA Character Customization",
        game: "World-of-Warcraft",
        website: "Nexus Mods"
    },
    {
        name: "AnyPet",
        game: "Minecraft",
        website: "Nexus Mods",
    },
    {
        name: "Restless Horizons",
        game: "Minecraft",
        website: "Curse Forage",
    },
    { 
        name: "Shared Progress",
        game: "Palworld",
        website:" Curse Forage"
    },
     {
        name: "Fast travel from anywhere",
        game: "Palworld",
        website: "Curse Forage",
    },
    { 
        name: "Better sanity",
        game: "Don't starve",
        website:" Nexus Mods"
    },
     {
        name: "The Daily Constant",
        game: "Don't starve",
        website: "Nexus Mods",
    },
    { 
        name: "Smile More",
        game: "Omori",
        website:"Mods.one"
    },
     {
        name: "Ambien",
        game: "Omori",
        website: "Mods.one",
    },
    { 
        name: "Show Follower Job Titles",
        game: "Cult of the lamb",
        website:"Nexus Mods"
    },
     {
        name: "Inspire ALL",
        game: "Cult of the lamb",
        website: "Nexus Mods",
    },
    { 
        name: "Cult Tweaker",
        game: "Cult of the lamb",
        website:" Nexus Mods"
    },
     {
        name: "Olympus Extra",
        game: "Hades",
        website: "Nexus Mods",
    },
    { 
        name: "Fixed god pool",
        game: "Hades",
        website:"Nexus Mods"
    },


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



function RemoveMod() { 
modList.pop();
showList();
}

function showList () {
    let list = document.getElementById("modList");
    list.innerHTML = "";
    for (let i = 0; i < modList.length; i++) 
        {
            list.innerHTML += "<li>" +
            modList[i].name + "-" +
            modList[i].website +
            "<button onclick = 'RemoveMod()'>Remove</button></li>";
        }
}