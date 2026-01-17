/**
 * Lógica de cálculo de ventas
 */

// Configuración de precios
const PRICES = {
    PLATO_COMPLETO: 18,
    SALCHIPAPA: 10,
    REFRESCO: 3
};

// Elementos del DOM
const inputs = {
    plato: document.getElementById('qty-plato'),
    salchi: document.getElementById('qty-salchi'),
    refresco: document.getElementById('qty-refresco'),
    change: document.getElementById('cash-change')
};

const displays = {
    totalPlato: document.getElementById('total-plato'),
    totalSalchi: document.getElementById('total-salchi'),
    totalRefresco: document.getElementById('total-refresco'),
    grandTotal: document.getElementById('grand-total'),
    finalTotal: document.getElementById('final-total')
};

const resetBtn = document.getElementById('reset-btn');

/**
 * Valida y limpia la entrada para asegurar que sea un entero positivo
 * @param {HTMLInputElement} input 
 */
function validateInput(input) {
    let value = input.value;
    
    // Eliminar caracteres no numéricos excepto el inicio
    value = value.replace(/[^0-9]/g, '');
    
    // Convertir a número para limpiar ceros a la izquierda
    if (value !== '') {
        input.value = parseInt(value, 10);
    } else {
        input.value = '';
    }
}

/**
 * Realiza los cálculos y actualiza la interfaz
 */
function calculateTotals() {
    const qtyPlato = parseInt(inputs.plato.value) || 0;
    const qtySalchi = parseInt(inputs.salchi.value) || 0;
    const qtyRefresco = parseInt(inputs.refresco.value) || 0;
    const cashChange = parseInt(inputs.change.value) || 0;

    const totalPlato = qtyPlato * PRICES.PLATO_COMPLETO;
    const totalSalchi = qtySalchi * PRICES.SALCHIPAPA;
    const totalRefresco = qtyRefresco * PRICES.REFRESCO;
    const salesTotal = totalPlato + totalSalchi + totalRefresco;
    const finalTotal = salesTotal + cashChange;

    // Actualizar displays
    displays.totalPlato.textContent = totalPlato.toLocaleString('es-BO');
    displays.totalSalchi.textContent = totalSalchi.toLocaleString('es-BO');
    displays.totalRefresco.textContent = totalRefresco.toLocaleString('es-BO');
    displays.grandTotal.textContent = salesTotal.toLocaleString('es-BO');
    displays.finalTotal.textContent = finalTotal.toLocaleString('es-BO');
}

/**
 * Inicialización de eventos
 */
function init() {
    // Escuchar cambios en los inputs
    Object.values(inputs).forEach(input => {
        input.addEventListener('input', () => {
            validateInput(input);
            calculateTotals();
        });

        // Prevenir caracteres inválidos en el teclado (e, +, -, .)
        input.addEventListener('keydown', (e) => {
            if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                e.preventDefault();
            }
        });
    });

    // Botón de reinicio
    resetBtn.addEventListener('click', () => {
        inputs.plato.value = '';
        inputs.salchi.value = '';
        inputs.refresco.value = '';
        inputs.change.value = '';
        calculateTotals();
    });

    // Cálculo inicial
    calculateTotals();
}

// Arrancar la aplicación
document.addEventListener('DOMContentLoaded', init);