let input = document.getElementById("display");

function displayValue(value) {
    input.value += value;
}

function calculate() {
    try {
        input.value = eval(input.value);
    } catch {
        input.value = "Error";
    }
}

function clearInput() {
    input.value = "";
}