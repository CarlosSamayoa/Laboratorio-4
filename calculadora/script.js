// Botón limpiar
document.getElementById('limpiar').onclick = function() {
    num1.value = '';
    num2.value = '';
    mostrarResultado('');
    operacion = null;
    if (btnOperacionActiva) {
        btnOperacionActiva.classList.remove('activa');
        btnOperacionActiva = null;
    }
};
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const resultado = document.getElementById('resultado');

let operacion = null;
let btnOperacionActiva = null;

function mostrarResultado(valor) {
    resultado.textContent = valor;
}

function obtenerValores() {
    const n1 = num1.value.trim();
    const n2 = num2.value.trim();
    if (n1 === '' || n2 === '') {
        mostrarResultado('Por favor ingresa ambos números.');
        return null;
    }
    return [parseFloat(n1), parseFloat(n2)];
}


function seleccionarOperacion(nombre, btn) {
    operacion = nombre;
    mostrarResultado('');
    if (btnOperacionActiva) {
        btnOperacionActiva.classList.remove('activa');
    }
    btn.classList.add('activa');
    btnOperacionActiva = btn;
}

document.getElementById('sumar').onclick = function() {
    seleccionarOperacion('sumar', this);
};
document.getElementById('restar').onclick = function() {
    seleccionarOperacion('restar', this);
};
document.getElementById('multiplicar').onclick = function() {
    seleccionarOperacion('multiplicar', this);
};
document.getElementById('dividir').onclick = function() {
    seleccionarOperacion('dividir', this);
};

// Botón igual
let btnIgual = document.getElementById('igual');
if (!btnIgual) {
    btnIgual = document.createElement('button');
    btnIgual.className = 'btn';
    btnIgual.id = 'igual';
    btnIgual.textContent = '=';
    document.querySelector('.buttons').appendChild(btnIgual);
}

btnIgual.onclick = function() {
    if (!operacion) {
        mostrarResultado('Selecciona una operación.');
        return;
    }
    const vals = obtenerValores();
    if (!vals) return;
    let res;
    switch (operacion) {
        case 'sumar':
            res = vals[0] + vals[1];
            break;
        case 'restar':
            res = vals[0] - vals[1];
            break;
        case 'multiplicar':
            res = vals[0] * vals[1];
            break;
        case 'dividir':
            if (vals[1] === 0) {
                mostrarResultado('No se puede dividir por cero.');
                return;
            }
            res = vals[0] / vals[1];
            break;
        default:
            mostrarResultado('Operación no válida.');
            return;
    }
    mostrarResultado(res);
};
