function Tinhtoan(){
    let he_so = document.getElementById("Heso").value;

    he_so = parseInt(he_so);

    let so_mu = document.getElementById("Somu").value;

    so_mu = parseInt(so_mu);

    let KetQUa = " ";

    let sum = 1;
    for(let i = 1; i <= so_mu; i++){
        sum *= he_so;
    }

    KetQUa = he_so + "^" + so_mu + " = " + sum; 

    console.log(KetQUa);

    document.getElementById("result").innerHTML = KetQUa;
}