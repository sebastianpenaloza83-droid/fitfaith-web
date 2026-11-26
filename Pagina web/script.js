// ==========================================
// 6. LÓGICA DEL EMBUDO DE VENTAS (CHECKOUT)
// ==========================================

// Variables globales para guardar la selección
let compraActual = {
    sede: '',
    plan: '',
    precio: ''
};

// Navegación entre pasos
function goToStep(stepNumber) {
    // Ocultar todos los pasos
    document.querySelectorAll('.funnel-step').forEach(step => {
        step.classList.remove('active');
    });
    // Apagar todos los indicadores
    document.querySelectorAll('.step').forEach(ind => {
        ind.classList.remove('active');
    });

    // Mostrar el paso actual
    document.getElementById(`step-${stepNumber}`).classList.add('active');
    
    // Encender los indicadores hasta el paso actual
    for (let i = 1; i <= stepNumber; i++) {
        document.getElementById(`indicator-${i}`).classList.add('active');
    }
}

// Acción al elegir sede
function selectSede(nombreSede) {
    compraActual.sede = nombreSede;
    document.getElementById('selected-sede-title').innerText = `Sede seleccionada: ${nombreSede}`;
    goToStep(2); // Avanza a los planes
}

// Acción al elegir plan
function selectPlan(nombrePlan, precioPlan) {
    compraActual.plan = nombrePlan;
    compraActual.precio = precioPlan;
    
    // Actualizar el resumen visual de compra en el paso 3
    document.getElementById('summary-sede').innerText = compraActual.sede;
    document.getElementById('summary-plan').innerText = compraActual.plan;
    
    // Calculamos el total visual sumando la inscripción ficticia para que se vea más realista
    let precioNumerico = parseInt(precioPlan.replace(/\D/g, '')); // Extrae los números
    let total = precioNumerico + 9900; // Suma la inscripción
    // Formatea el número de vuelta a COP (ej. 89900 -> $ 89.900 COP)
    let totalFormateado = '$ ' + total.toLocaleString('es-CO') + ' COP';
    
    document.getElementById('summary-price').innerText = totalFormateado;
    
    goToStep(3); // Avanza al checkout
}

// Simulación de envío del formulario final
function processCheckout() {
    const nombre = document.getElementById('chkNombre').value;
    alert(`¡Gracias ${nombre}!\nTu inscripción al ${compraActual.plan} en la sede ${compraActual.sede} por ${document.getElementById('summary-price').innerText} ha sido exitosa.\nRevisa tu correo para continuar con el pago.`);
    
    // Reinicia el embudo
    document.getElementById('checkoutForm').reset();
    goToStep(1);
}