function check(n){
    if(n < 2){
        return false;
    }

    if(n === 2){
        return true;
    }

    if(n % 2 === 0){
        return false;
    }

    for(let i = 3; i <= Math.sqrt(n); i++){
        if(n % i === 0){
            return false;
        }
    }
    return true;
}



function desploy(){

    let number = document.getElementById("numberInput").value;

    number = parseInt(number);
    
    let ketQua = " ";

    for(let i = 0; i < number; i++){
        if(check(i) === true){
            ketQua += i + " "; 
        }
    }

console.log("cac so nguyen to nho hon " + number + " la: " + ketQua);

alert("cac so nguyen to nho hon " + number + " la: " + ketQua);

document.getElementById("result").innerHTML = "cac so nguyen to nho hon " + number + " la: " + ketQua;



}