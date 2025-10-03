function convertBinary() {
    let binary = document.getElementById("binaryInput").value;

    // kiểm tra hợp lệ
    if (!/^[01]+$/.test(binary)) {
        alert("Vui lòng nhập số nhị phân hợp lệ (chỉ gồm 0 và 1).");
        return;
    }

    let decimal = 0;
    let power = 0;

    // duyệt từ phải qua trái
    for (let i = binary.length - 1; i >= 0; i--) {
        let digit = parseInt(binary[i]);
        decimal += digit * Math.pow(2, power);
        power++;
    }

    let ketQua = "Số nhị phân " + binary + " = " + decimal + " (hệ 10)";
    console.log(ketQua);
    document.getElementById("result").innerHTML = ketQua;
}
