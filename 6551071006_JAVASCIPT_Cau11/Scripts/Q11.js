function daoNguocSN(){
    let number = document.getElementById("numberInput").value;
    
    number = parseInt(number);

    let KetQUa = " ";

    if(isNaN(number) || number < 0) {
        KetQUa = " so nguyen duong ban nhap khong hop le!"
    }else{
        let dao_nguoc = 0;
        let temp = number;

        while(temp > 0){
            let digit = temp % 10;
            dao_nguoc = dao_nguoc * 10 + digit;
            temp = Math.floor(temp / 10);
        }

        KetQUa = number + " Da dao nguoc la: " + dao_nguoc;
    }

    console.log(KetQUa);

    document.getElementById("result").innerHTML = KetQUa;
}