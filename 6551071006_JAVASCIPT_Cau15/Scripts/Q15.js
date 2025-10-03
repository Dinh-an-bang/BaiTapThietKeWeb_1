// a) Khởi tạo đối tượng User
let u = {
    Name: "Max",
    Age: 20
};

// In ra thông tin ban đầu
console.log("Thông tin ban đầu:");
console.log("Tên: " + u.Name + ", Tuổi: " + u.Age);

document.getElementById("result").innerHTML =
    "<b>Thông tin ban đầu:</b><br>" +
    "Tên: " + u.Name + "<br>" +
    "Tuổi: " + u.Age + "<br><br>";

u.Surname = "Lee";

u.Age = 30;

console.log("Thông tin sau khi thay đổi:");
console.log("Tên: " + u.Name + " " + u.Surname + ", Tuổi: " + u.Age);

document.getElementById("result").innerHTML +=
    "<b>Thông tin sau khi thay đổi:</b><br>" +
    "Tên: " + u.Name + " " + u.Surname + "<br>" +
    "Tuổi: " + u.Age;
