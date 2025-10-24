const firebaseConfig = {
  apiKey: "AIzaSyBc6cEytZOvAxFuD8VqT-wR9VDIEShRiAQ",
  authDomain: "asterisk-b6810.firebaseapp.com",
  projectId: "asterisk-b6810",
  storageBucket: "asterisk-b6810.firebasestorage.app",
  messagingSenderId: "912274769651",
  appId: "1:912274769651:web:bc4791ffcabab9b8b75986",
  measurementId: "G-008PDW6KPB"
};
// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Referencias a los elementos del formulario
const form = document.getElementById('report-form');
const inputs = {
    softwareHardware: document.getElementById('software-hardware'),
    hardwareCost: document.getElementById('hardware-cost'),
    softwareCost: document.getElementById('software-cost'),
    laborCost: document.getElementById('labor-cost'),
    additionalCost: document.getElementById('additional-cost')
};
const totalBudgetSpan = document.getElementById('total-budget');

// Función para calcular y mostrar el total
function calculateTotal() {
    const hardware = parseFloat(inputs.hardwareCost.value) || 0;
    const software = parseFloat(inputs.softwareCost.value) || 0;
    const labor = parseFloat(inputs.laborCost.value) || 0;
    const additional = parseFloat(inputs.additionalCost.value) || 0;
    const total = hardware + software + labor + additional;
    totalBudgetSpan.textContent = total.toFixed(2);
}

// Escuchar cambios en los campos de costo para actualizar el total
Object.values(inputs).forEach(input => {
    if (input.type === 'number') {
        input.addEventListener('input', calculateTotal);
    }
});

// Manejar el envío del formulario
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const hardware = parseFloat(inputs.hardwareCost.value);
    const software = parseFloat(inputs.softwareCost.value);
    const labor = parseFloat(inputs.laborCost.value);
    const additional = parseFloat(inputs.additionalCost.value);

    // Crear el objeto que se guardará en Firestore
    const newReport = {
        softwareHardwareUtilizar: inputs.softwareHardware.value,
        presupuesto: {
            hardware: hardware,
            softwareYLicencias: software,
            manoDeObra: labor,
            costosAdicionales: additional,
            presupuestoTotalEstimado: hardware + software + labor + additional
        },
        fechaDeRegistro: firebase.firestore.FieldValue.serverTimestamp()
    };

    // Guardar en la base de datos
    db.collection("reportes").add(newReport)
        .then((docRef) => {
            alert(`¡Reporte registrado con éxito! ID: ${docRef.id}`);
            form.reset(); // Limpiar el formulario
            totalBudgetSpan.textContent = "0.00";
        })
        .catch((error) => {
            console.error("Error al agregar el documento: ", error);
            alert("Hubo un error al registrar el reporte. Revisa la consola.");
        });
});