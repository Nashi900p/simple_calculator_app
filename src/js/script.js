function calculate() {
    var n1 = Number(document.getElementById('num1').value);
    var n2 = Number(document.getElementById('num2').value);
    var op = document.getElementById('operation').value;
    var resultElement = document.getElementById('result');

    if (isNaN(n1) || isNaN(n2)) {
        resultElement.textContent = "Preencha os dois números.";
        return;
    }

    var r;

    if (op === "add") {
        r = n1 + n2;
    } else if (op === "sub") {
        r = n1 - n2;
    } else if (op === "mul") {
        r = n1 * n2;
    } else if (op === "div") {
        if (n2 === 0) {
            resultElement.textContent = "Não é possível dividir por zero.";
            return;
        }
        r = n1 / n2;
    }

    resultElement.textContent = "Resultado: " + r;
}

document.getElementById("calculate").addEventListener("click", calculate);
