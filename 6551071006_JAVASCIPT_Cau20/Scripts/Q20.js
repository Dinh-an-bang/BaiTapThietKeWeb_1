function showDateTime() {
    let now = new Date();

    // Lấy ngày, tháng, năm
    let day = now.getDate();
    let month = now.getMonth() + 1;
    let year = now.getFullYear();

    // Lấy giờ, phút, giây
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Chuỗi định dạng
    let dateStr = "Ngày: " + day + "/" + month + "/" + year;
    let timeStr = "Giờ: " + hours + ":" + minutes + ":" + seconds;

    // Xuất ra alert
    alert(dateStr + " " + timeStr);

    // In ra màn hình
    document.getElementById("result").innerHTML = dateStr + " " + timeStr;
}
