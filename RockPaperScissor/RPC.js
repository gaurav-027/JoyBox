let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")
const msg_cont=document.querySelector(".msg_container")

let userScoreVal=document.querySelector("#user-score");
let compScoreVal=document.querySelector("#comp-score");

const drawGame=()=>{
    msg.innerText="Game Was Draw";
    msg_cont.style.backgroundColor="#D3DAD9"
    msg_cont.style.color="#37353E"
}

const showWinner=(userWin, userChoice, comp_Choice)=>{
    if(userWin){
        userScore++;
        userScoreVal.innerText=userScore;
        msg.innerText=`You Win..! Your ${userChoice} Beats Computer's ${comp_Choice}`;
        msg_cont.style.backgroundColor="#8FA31E"
    }else{
        compScore++;
        compScoreVal.innerText=compScore;
        msg.innerText=`You Lost..! Computer's ${comp_Choice} Beats Your ${userChoice}`;
        msg_cont.style.backgroundColor="#E62727";
    }
}

const playGame=(userChoice)=>{
    const comp_Choice=getCompChoice();
    if(userChoice===comp_Choice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice==="Rock"){
            userWin=comp_Choice==="Paper"?false:true;
        }else if(userChoice==="Paper"){
            userWin=comp_Choice==="Scissors"?false:true;
        }else{
            userWin=comp_Choice==="Rock"?false:true;
        }
        showWinner(userWin, userChoice, comp_Choice);
    }
};

const getCompChoice=()=>{
    const options=["Rock","Paper","Scissors"];
    let randIndex=Math.floor(Math.random()*3);
    return options[randIndex];
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})