
let leapYear = () => {
    let year = document.getElementById("year").value;
    console.log(year);
    if(year % 4 == 0 && year % 100 != 0 || year % 400 == 0){
        document.getElementById("answer").innerHTML = "ნაკიანია";
    }
    else{
        document.getElementById("answer").innerHTML = "არ არის ნაკიანი";
    }
}
document.getElementById("yearBtn").addEventListener("click", leapYear);