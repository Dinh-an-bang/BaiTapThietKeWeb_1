let Hinhtru = {
    radius: 10,
    height: 15
};

// a) In ra thông tin và thể tích ban đầu
console.log("Radius: " + Hinhtru.radius);
console.log("Height: " + Hinhtru.height);

let dienTichToanPhan1 = 2 * Math.PI * Hinhtru.radius * (Hinhtru.height + Hinhtru.radius);

document.getElementById("result").innerHTML = 
"<b>THONG TIN HINH TRU BAN DAU</b><br>" + 
"Radius: " + Hinhtru.radius + "<br>" + 
"Height: " + Hinhtru.height + "<br>" + 
"Dien tich toan phan ban dau: " + dienTichToanPhan1.toFixed(2) + "<br><br>";

// b) Cập nhật height = 30
Hinhtru.height = 30;

console.log("Radius: " + Hinhtru.radius);
console.log("Height: " + Hinhtru.height);

// Tính diện tích toàn phần: S = 2πr(h + r)
let dienTichToanPhan = 2 * Math.PI * Hinhtru.radius * (Hinhtru.height + Hinhtru.radius);

console.log("Area: " + dienTichToanPhan);

document.getElementById("result").innerHTML += 
"<b>THONG TIN  HINH TRU SAU THAY DOI</b><br>" + 
"Radius: " + Hinhtru.radius + "<br>" + 
"Height: " + Hinhtru.height + "<br>" +
"dien tich toan phan sau thay doi: " + dienTichToanPhan.toFixed(2) + "<br><br>";
