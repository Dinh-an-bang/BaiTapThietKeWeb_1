function caculator(){
    let giaithua = 1;

let number = document.getElementById("numberInput").value;

number = parseInt(number);


for(let i = 1; i <= number; i++){
    giaithua *= i;
}

let KetQua = " ";

KetQua = number + "! = " + giaithua;

console.log(KetQua);
document.getElementById("result").innerHTML = KetQua;
}