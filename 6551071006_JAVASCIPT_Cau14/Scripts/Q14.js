let Student = {
    Name: "ĐINH AN BANG",
    numberID: "6551071006",
    Gender: "NAM"
};

// in ra console
console.log("NAME: " + Student.Name);
console.log("ID: " + Student.numberID);
console.log("GENDER: " + Student.Gender);

// in ra alert
alert(
    "NAME: " + Student.Name + "\n" + 
    "ID: " + Student.numberID + "\n" +
    "GENDER: " + Student.Gender
);

// In ra web
document.getElementById("result").innerHTML =
    "NAME: " + Student.Name + "<br>" +
    "ID: " + Student.numberID+ "<br>" +
    "GENDER: " + Student.Gender;

