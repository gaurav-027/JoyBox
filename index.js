let load=document.querySelector(".loader");
let play1=document.querySelector(".play1");
let play2=document.querySelector(".play2");
let play3=document.querySelector(".play3");
let btn1=document.querySelector(".about");
let btn2=document.querySelector(".cross")
let side=document.querySelector(".about_cont");

setTimeout(()=>{
    load.style.visibility="hidden";
    document.body.style.overflow = "auto";
},2000);

play1.addEventListener("click",()=>{
    window.location.href="./TicTacToe/TicTacToe.html";
})

play2.addEventListener("click",()=>{
    window.location.href="./RockPaperScissor/RPS.html";
})

play3.addEventListener("click",()=>{
    window.location.href="./Simon_Game/simon.html";
})

btn1.addEventListener("click",()=>{
    side.style.visibility="visible";
    document.body.style.overflow = "hidden";
    side.style.overflow="auto";
});
btn2.addEventListener("click",()=>{
    side.style.visibility="hidden";
    document.body.style.overflow = "auto"; 
});
let buttons=document.querySelectorAll(".flipBtn");
  buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const cardInner = btn.closest(".box").querySelector(".box-inner");
        cardInner.classList.toggle("flip");
      });
    });
