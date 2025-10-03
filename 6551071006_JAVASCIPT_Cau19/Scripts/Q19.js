function calculateInterest() {
    let principal = parseFloat(document.getElementById("principal").value);
    let rate = parseFloat(document.getElementById("rate").value) / 100; // % -> số thực
    let years = parseInt(document.getElementById("years").value);

    if (isNaN(principal) || isNaN(rate) || isNaN(years) || principal <= 0 || rate < 0 || years <= 0) {
        alert("Vui lòng nhập dữ liệu hợp lệ!");
        return;
    }

    // công thức A = P * (1 + r)^n
    let amount = principal * Math.pow(1 + rate, years);

    let ketQua = "Sau " + years + " năm, tổng số tiền = " + amount.toFixed(2) + " (gốc + lãi).";

    console.log(ketQua);
    document.getElementById("result").innerHTML = ketQua;
}
