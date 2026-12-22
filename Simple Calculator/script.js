
function calculate(operator) {

    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    let result;

    if (a === "" || b === "") {
        result = "Enter Both Numbers!";
    }
    else {
        a = Number(a);
        b = Number(b);

        if (operator === "+") {
            result = a + b;
        }

        else if (operator === "-") {
            result = a - b;
        }

        else if (operator === "*") {
            result = a * b;
        }

        else if (operator === "/") {

            if (b === 0) {
                result = "Cannot Divide by Zero!";
            }
            else {
                result = a / b;
            }
        }
    }

    document.getElementById("result").innerHTML = result;
}

function clearCalculator() {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";

    document.getElementById("result").innerHTML = "0";
}
