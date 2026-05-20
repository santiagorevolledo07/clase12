let operandoa;
let operandob;
let operacion;

function init() {
    // 1. Vinculamos los elementos del HTML
    let resultado = document.getElementById('resultado');
    let suma = document.getElementById('suma');
    let resta = document.getElementById('resta');
    let multiplicacion = document.getElementById('multiplicacion');
    let division = document.getElementById('division');
    let igual = document.getElementById('igual');
    let reset = document.getElementById('reset'); 
    let porcentaje = document.getElementById('porcentaje');
    let potenciacion = document.getElementById('potenciacion');
    let radicacion = document.getElementById('radicacion');
    let logaritmo = document.getElementById('logaritmo');
    

    let uno = document.getElementById ('uno');
    let dos = document.getElementById ('dos');
    let tres = document.getElementById ('tres');
    let cuatro = document.getElementById('cuatro');
    let cinco = document.getElementById('cinco');
    let seis = document.getElementById('seis');
    let siete = document.getElementById('siete');
    let ocho = document.getElementById('ocho');
    let nueve = document.getElementById('nueve');
    let cero = document.getElementById('cero');
    
    uno.onclick = function (e) {
        resultado.textContent = resultado.textContent + "1";
    }

    dos.onclick = function (e) {
        resultado.textContent = resultado.textContent + "2";
    }
    
    tres.onclick = function (e) {
        resultado.textContent = resultado.textContent + "3";
    }
    cuatro.onclick = function (e) {
        resultado.textContent = resultado.textContent + "4";
    }
    cinco.onclick = function (e) {
        resultado.textContent = resultado.textContent + "5";
    }
    seis.onclick = function (e) {
        resultado.textContent = resultado.textContent + "6";
    }
    siete.onclick = function (e) {
        resultado.textContent = resultado.textContent + "7";
    }
    ocho.onclick = function (e) {
        resultado.textContent = resultado.textContent + "8";
    }
    nueve.onclick = function (e) {
        resultado.textContent = resultado.textContent + "9";
    }
    cero.onclick = function (e) {
        resultado.textContent = resultado.textContent + "0";
    }



    
    suma.onclick = function (e) {
        operandoa = resultado.textContent;
        operacion = "+";
        limpiar();
    }
    
    resta.onclick = function (e) {
    operandoa = resultado.textContent;
    operacion = "-";
    limpiar();
    }

    multiplicacion.onclick = function (e) {
    operandoa = resultado.textContent;
    operacion = "*";
    limpiar();
    }

    division.onclick = function (e) {
    operandoa = resultado.textContent;
    operacion = "/";
    limpiar();
    }
    porcentaje.onclick = function (e) {
    operandoa = resultado.textContent;
    operacion = "%";
    limpiar();
    }
    potenciacion.onclick = function (e) {
    operandoa = resultado.textContent;
    operacion = "^";
    limpiar();
    }
    radicacion.onclick = function (e) {
    operandoa = resultado.textContent;
    operacion = "√";
    limpiar();
    }
    logaritmo.onclick = function (e) {
    operandoa = resultado.textContent;
    operacion = "log";
    limpiar();
    }

   
    igual.onclick = function (e) {
        operandob = resultado.textContent; // Guardamos el segundo número
        resolver(); // Ejecutamos la operación
    }
    
    
    reset.onclick = function (e) {
        resultado.textContent = "";
        operandoa = 0;
        operandob = 0;
        operacion = "";
    }

    
    function limpiar() {
        resultado.textContent = "";
    }

    function resolver() {
        let res = 0;
        switch(operacion) {
            case "+":
                res = parseFloat(operandoa) + parseFloat(operandob);
                break;
            case "-":
            res = parseFloat(operandoa) - parseFloat(operandob);
                break;
        case "*":
            res = parseFloat(operandoa) * parseFloat(operandob);
               break;
        case "/":
            if (parseFloat(operandob) === 0) {
                resultado.textContent = "Eso no da manito";
                return;
            }
            res = parseFloat(operandoa) / parseFloat(operandob);
                break;
        case "%":
            res = parseFloat(operandoa) % parseFloat(operandob);
                break;
        case "^":
            res = Math.pow(parseFloat(operandoa), parseFloat(operandob));
                break;
        case "√":
            res = Math.sqrt(parseFloat(operandoa));
                break;
        case "log":
            res = Math.log10(parseFloat(operandoa));
                break;
            
        }
        resultado.textContent = res;
    }
}