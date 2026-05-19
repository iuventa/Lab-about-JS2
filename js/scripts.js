function burgerbar(){

    let height = document.getElementById("header").style.height;
    console.log(height);
    
    if(height == "400px"){
        document.getElementById("header").style.height = "120px";
    }
    else{
        document.getElementById("header").style.height = "400px";
    }

}


//var username = window.prompt("damiwere sheni saxeli:"); //string
//document.write(username);
// window.alert(username);


