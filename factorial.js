// FUNCIÓN PARA SOLICITAR Y VALIDAR NÚMERO
function solicitarNumero() {
    let numero;
    let esValido = false;
    
    while (!esValido) {
        let entrada = prompt("Ingresa un número para calcular su factorial:");
        
        numero = Number(entrada);
        
        if (!isNaN(numero) && numero >= 0 && Number.isInteger(numero)) {
            esValido = true;
        } else {
            alert("Ojito: Debes ingresar un número entero positivo o cero.");
        }
    }
    
    return numero;
}

// FUNCIÓN PARA CALCULAR FACTORIAL
function calcularFactorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
        resultado *= i;
    }
    
    return resultado;
}

// FUNCIÓN PARA GENERAR CÁLCULO DETALLADO
function generarCalculoDetallado(n) {
    if (n === 0 || n === 1) {
        return `${n}! = 1`;
    }
    
    let calculo = "";
    for (let i = 1; i <= n; i++) {
        calculo += i;
        if (i < n) calculo += " × ";
    }
    
    return `${n}! = ${calculo}`;
}

// FUNCIÓN PARA MOSTRAR RESULTADO
function mostrarResultado(numero, factorial) {
    const mensaje = `El factorial de ${numero} es: ${factorial}`;
    
    // Mostrar en consola
    console.log(mensaje);
    console.log(`Cálculo: ${generarCalculoDetallado(numero)}`);
    
    // Mostrar en el DOM
    const divResultado = document.getElementById('resultado');
    divResultado.innerHTML = `
        <h2> Resultado:</h2>
        <p><strong>${numero}! = ${factorial}</strong></p>
        <p><em>Cálculo: ${generarCalculoDetallado(numero)}</em></p>
        <hr>
        <button onclick="main()"> Calcular otro factorial</button>
    `;
}

// FUNCIÓN PRINCIPAL
function main() {
    console.log(" Calculadora de Factorial iniciada");
    
    const numero = solicitarNumero();
    
    const factorial = calcularFactorial(numero);
    mostrarResultado(numero, factorial);
}

// EJECUTAR AL CARGAR LA PÁGINA
window.onload = function() {
    main();
};