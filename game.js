let userScore =0;
let compScore =0;

const choices =document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");
const msguserscore =document.querySelector("#user-score")
const msgcompscore =document.querySelector("#comp-score")
console.log("Number of choices found:", choices.length);

const showwinner =(userwin,userchoice,compchoice)=>{
    if(userwin){
        userScore++;
        msguserscore.innerText=userScore;
        console.log("you Win");
        msg.innerText=`You Win. Your ${userchoice} Beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        msgcompscore.innerText=compScore;
        console.log("You lose");
        msg.innerText=`You Lost. ${compchoice} Beats Your ${userchoice}`;
         msg.style.backgroundColor="red";
    }
}

const drawgame=()=>{
    console.log("game was draw");
     msg.innerText="Game was Draw  Play Again!";
      msg.style.backgroundColor="#081b31";
}

const gencompchoice =() =>{
    const options =["rock","paper","scissors"];
    const ranIdx = Math.floor(Math.random() *3);
    return options[ranIdx];
}

const playgame =(userchoice) =>{
    console.log("user choice =" ,userchoice);
    const compchoice =gencompchoice();
    console.log("computer choice =" ,compchoice);
    if(compchoice === userchoice){
        drawgame();
    }else{
        let userwin=true;
        if(userchoice === "rock"){
            //paper , scissors
            userwin = compchoice ==="paper" ?false : true;
        }else if(userchoice ==="paper"){
            //rock , scissors
            userwin = compchoice==="scissors"?false:true;
        }else{
            userwin = compchoice ==="rock"?false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
}

choices.forEach((choice) =>{
    choice.addEventListener("click" , ()=>{
        const userchoice =choice.getAttribute("id")
        playgame(userchoice);
    });
});