console.log("Login Functionality coming soon...");

document.getElementById("login-btn").addEventListener("click", function() {
    // 1- get the mobile number
    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value;
    console.log(contactNumber);
    // 2- get the pin
    const inputPin = document.getElementById("input-pin");
    const pin = inputPin.value;
    console.log(pin);

    // 3- match the mobile number and pin with the database
    if(contactNumber == "01311779380" && pin == "1234") {

    // 3-1 true => alert> homepage
    alert("login success");

    window.location.assign("/home.html");

    } else {
    // 3-2 false => alert> return
    alert("login Failed")
    return; 
    }
});