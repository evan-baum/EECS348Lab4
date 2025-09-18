function updateParagraph() {
    var border_R = document.getElementById("border_R").value;
    var border_G = document.getElementById("border_G").value;
    var border_B = document.getElementById("border_B").value;
    var border_W = document.getElementById("border_W").value;
    var background_R = document.getElementById("background_R").value;
    var background_G = document.getElementById("background_G").value;
    var background_B = document.getElementById("background_B").value;

    var element = document.getElementById("example");
    element.style.borderColor = `rgb(${border_R},${border_G},${border_B})`;
    element.style.borderWidth = border_W;
    element.style.backgroundColor = `rgb(${background_R},${background_G},${background_B})`;
}

function checkPasswords() {
    var pass_1 = document.getElementById("pass_1").value;
    var pass_2 = document.getElementById("pass_2").value;

    if (pass_1 != pass_2) {
        alert("Passwords do not match")
    }
    else if (pass_1.length < 8) {
        alert("Passwords less than 8 characters")
    }
    else {
        alert("Passwords match!")
    }
}