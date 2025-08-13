document.addEventListener("DOMContentLoaded", () => {
    const celcius = document.getElementById("input1");
    const fahrenheit = document.getElementById("input2");
    const kelvin = document.getElementById("input3");

    celcius.addEventListener("input", () => {
        let val = parseFloat(celcius.value);
        if (!isNaN(val)) {
            fahrenheit.value = (val * 9/5 + 32).toFixed(2);
            kelvin.value = (val + 273.15).toFixed(2);
        } else {
            fahrenheit.value = kelvin.value = "";
        }
    });

    fahrenheit.addEventListener("input", () => {
        let val = parseFloat(fahrenheit.value);
        if (!isNaN(val)) {
            celcius.value = ((val - 32) * 5/9).toFixed(2);
            kelvin.value = ((val - 32) * 5/9 + 273.15).toFixed(2);
        } else {
            celcius.value = kelvin.value = "";
        }
    });

    kelvin.addEventListener("input", () => {
        let val = parseFloat(kelvin.value);
        if (!isNaN(val)) {
            celcius.value = (val - 273.15).toFixed(2);
            fahrenheit.value = ((val - 273.15) * 9/5 + 32).toFixed(2);
        } else {
            celcius.value = fahrenheit.value = "";
        }
    });
});