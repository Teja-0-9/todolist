const rock=document.getElementById("rock");
const scissor=document.getElementById("Scissor");
const paper=document.getElementById("paper");

let playermove='';
rock.addEventListener("click",()=>{
    playermove="rock";
});

scissor.addEventListener("click",()=>{
    playermove="scissor";
});

paper.addEventListener("click",()=>{
    playermove="paper";
});

function winner(){
    let ans=computermove();
}

function computermove(){
    return Math.random()*
}