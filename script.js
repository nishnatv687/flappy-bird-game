const bird = document.querySelector(".bird-png");
const game =document.querySelector(".game");

let birdTop=200;
let gravity=2;

setInterval(()=>{
if(isGameOver) return;
birdTop+=gravity;
bird.style.top=birdTop + "px";

if(birdTop>game.clientHeight || bird.top<0){
    gameOver();
}
},20);

document.addEventListener('keydown',(e)=>{
 if(e.code==="Space"){
    birdTop=birdTop-60;
 }
});

function createPipe(){
    
    if(isGameOver) return;

    let gap=100;
    const pipeTop=document.createElement("div");
    const pipeBottom=document.createElement("div");

    pipeTop.className="pipe";
    pipeBottom.className="pipe"

    let gameHeight=game.clientHeight;
    let maxHeight=gameHeight-gap-60;

    let topHeight=Math.random()*maxHeight + 50;
    let bottomHeight=maxHeight-topHeight-gap;

    pipeTop.style.height=topHeight+"px";
    pipeBottom.style.height=bottomHeight+"px";

    game.append(pipeTop,pipeBottom);
    pipeTop.style.top=0 + "px";
    pipeBottom.style.bottom=0 + "px";

    let pipeLeft=game.clientWidth;
    pipeTop.style.left=pipeLeft +"px";
    pipeBottom.style.left=pipeLeft+"px";

    let move =setInterval(()=>{
        pipeLeft-=2
        pipeTop.style.left=pipeLeft +"px";
        pipeBottom.style.left=pipeLeft+"px";

        let birdRect =bird.getBoundingClientRect();
        let topRect=pipeTop.getBoundingClientRect();
        let BottomRect=pipeBottom.getBoundingClientRect();

        if(birdRect.right>topRect.left && birdRect.left<topRect.right &&(birdRect.top<topRect.bottom || birdRect.bottom>BottomRect.top)){
           gameOver();
           clearInterval(move);
        }

        if(pipeLeft<-40){
            pipeTop.remove();
            pipeBottom.remove();
            clearInterval(move);
        }
    },20)
}

setInterval(createPipe,2000)

let isGameOver=false;
function gameOver(){
 if(isGameOver)return;
 alert("Your Game is Over");

 isGameOver=true;
 location.reload();
}