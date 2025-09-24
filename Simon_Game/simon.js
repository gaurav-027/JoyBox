let gamesq=[];
let usersq=[];

let btns=["red","yellow","purple","green"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started==false){
        started=true;
    }

    levelup();
})

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

function levelup(){
    usersq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*3)
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
    gamesq.push(randColor);
}

function checkAns(idx){
    if(usersq[idx]===gamesq[idx]){
        if(usersq.length==gamesq.length){
            setTimeout(levelup,500);
        }
    }else{
        h2.innerHTML=`Game Over..! Your score was <b>${level}</b> <br> Press any key to restart`;
        reset();
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
    }

}

function btnPress(){
    let btn=this;
    btnFlash(btn);

    let userColor=btn.getAttribute("id");
    usersq.push(userColor);
    checkAns(usersq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gamesq=[];
    usersq=[];
    level=0;

}