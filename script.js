function calcularFactorial() {

    let numero = parseInt(document.getElementById("numero").value);
    let resultado = document.getElementById("resultado");

    if (numero < 0){
        resultado.innerHTML = "Por favor, ingrese un número entero positivo.";
        return;
    }

    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    resultado.innerHTML = "El factorial de " + numero + " es: " + factorial;

}