const canvas = document.getElementById("game");

canvas.width = 500;
canvas.height = 500;
const ctx = canvas.getContext("2d");
let scr=0;
let highscore=localStorage.getItem("highscore") || 0;
document.getElementById("highscore").textContent =
    `High Score: ${highscore}`;
let s=20;
let speedX=20;
let speedY=0;
let a= 20*(Math.floor(Math.random() * 25));
let b = 20*(Math.floor(Math.random() * 25));
let arr=[
    [100,100]
]

function drawgame(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#00ff88";
    
    for (let i=0;i<arr.length;i++){
        ctx.shadowColor = "#00ff88";
        ctx.shadowBlur = 10;;
        ctx.fillRect(arr[i][0],arr[i][1], s, s);
        ctx.shadowBlur = 0;

    }
    
    
    ctx.fillStyle = "#ff4d4d";
    ctx.fillRect(a,b, s, s);
    for(let i=arr.length-1; i>0;i-- ){
        arr[i][0]=arr[i-1][0];
        arr[i][1]=arr[i-1][1];
    }
    arr[0][0]+= speedX;
    arr[0][1]+= speedY;
    if(arr[0][0] < 0 || arr[0][0] >= canvas.width || arr[0][1] < 0 || arr[0][1] >= canvas.height){
        resetGame();
}

    
    for(let i=1;i<arr.length;i++){
        if(arr[0][0]==arr[i][0]&& arr[0][1]==arr[i][1]){
            console.log("SELF COLLISION");
            resetGame();
            return;

        }
    }
    if (arr[0][0]==a && arr[0][1]==b){
        console.log("FOOD EATEN");
        let tail = arr[arr.length - 1];
        arr.push([tail[0], tail[1]]);
        
        a= 20*(Math.floor(Math.random() * 25));
        b = 20*(Math.floor(Math.random() * 25));
        scr+=1;
        let sr= document.getElementById("score");
        sr.textContent=(`Score: ${scr}`);
         
        
        console.log(arr.length);
         
    }


}
setInterval(drawgame, 200);
window.addEventListener("keydown", changeDirection);

function changeDirection(event){

    if(event.key === "ArrowUp" && speedY!=20){
        speedX = 0;
        speedY = -20;
    }

    else if(event.key === "ArrowDown" && speedY!=-20){
        speedX = 0;
        speedY = 20;
    }

    else if(event.key === "ArrowLeft" && speedX!=20){
        speedX = -20;
        speedY = 0;
    }

    else if(event.key === "ArrowRight" && speedX!=-20){
        speedX = 20;
        speedY = 0;
    }}
console.log(canvas);
function resetGame(){
    if(scr > highscore){
        highscore = scr;

        localStorage.setItem("highscore", highscore);

        document.getElementById("highscore").textContent =
            `High Score: ${highscore}`;
    }
    speedX = 20;
    speedY = 0;
    arr = [[100,100]];
    scr = 0;

    document.getElementById("score")
        .textContent = `Score: ${scr}`;
}