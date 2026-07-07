const intro = document.getElementById("intro");
const letterScreen = document.getElementById("letterScreen");
const endScreen = document.getElementById("endScreen");

const typedText = document.getElementById("typedText");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

const music = document.getElementById("music");

let typing = false;

function sleep(ms){
    return new Promise(resolve=>setTimeout(resolve,ms));
}

async function escribirCarta(){

    typing = true;

    typedText.textContent="";

    for(let i=0;i<carta.length;i++){

        typedText.textContent += carta[i];

        if(carta[i]==="\n"){
            await sleep(80);
        }else{
            await sleep(28);
        }

        typedText.scrollTop = typedText.scrollHeight;
    }

    typing = false;

// La carta queda visible hasta que la persona decida continuar.

const boton = document.createElement("button");
boton.textContent = "Continuar";
boton.style.marginTop = "40px";

document.querySelector(".letter").appendChild(boton);

boton.addEventListener("click", () => {

    letterScreen.classList.remove("active");
    endScreen.classList.add("active");

});

}

startButton.addEventListener("click",async()=>{

    intro.classList.remove("active");

    letterScreen.classList.add("active");

    music.volume=.35;

    try{
        await music.play();
    }catch(e){}

    escribirCarta();

});


restartButton.addEventListener("click",()=>{

    endScreen.classList.remove("active");

    intro.classList.add("active");

    typedText.textContent="";

    music.currentTime=0;

});


document.addEventListener("keydown",(e)=>{

    if(e.key===" " && typing){

        e.preventDefault();

        typedText.textContent=carta;

    }

});