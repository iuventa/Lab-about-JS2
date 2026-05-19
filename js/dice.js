function dice(){
    // console.log("test");
    let randNumber1 = Math.floor(Math.random()*6) + 1; 
     let randNumber2 = Math.floor(Math.random()*6) + 1; 
    console.log(randNumber1, typeof(randNumber1), randNumber2);
    

    document.getElementById("image1").src = "img/dice"+randNumber1+".png";
     document.getElementById("image2").src = `img/dice${randNumber2}.png`;
    
    let pasuxi;
    if(randNumber1 > randNumber2){
       pasuxi = "🚩 Winner is PLAYER 1";
    }
    else if(randNumber1 < randNumber2){
        pasuxi = "Winner is PLAYER 2 🚩";
    }
    else{
        pasuxi = "DRAW";
    }
     document.getElementById("winner").innerHTML = pasuxi;
     document.getElementById("winner").className = "winner";
}
document.getElementById("rollBtn").addEventListener("click", dice);