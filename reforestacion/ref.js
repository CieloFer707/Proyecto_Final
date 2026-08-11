function simular() {
let numvoluntarios = parseInt(prompt("Ingrese el número de voluntarios:"));

if (isNaN(numvoluntarios) || numvoluntarios <= 0) {
    alert("Por favor, ingrese un número válido de voluntarios.");
    return;
}

let totalArboles = 0;
let detalle = "<h3>Detalle de la Siembra:</h3><ul>";

for (let i = 1; i <= numvoluntarios; i++) {
    let arbolxVoluntario = parseInt(prompt(`Ingrese el número de árboles plantados por el voluntario ${i}:`));

    if (isNaN(arbolxVoluntario) || arbolxVoluntario < 0) {
        arbolxVoluntario = 0; 
    }

    totalArboles += arbolxVoluntario;
    detalle += `<li><p><strong>Voluntario ${i}: Sembró ${arbolxVoluntario} árboles</li>`;
}

detalle += "</ul>";

let promedio = totalArboles / numvoluntarios;

detalle += "<hr>";
    detalle += `<p><strong>Total de árboles sembrados:</strong> ${totalArboles}</p>`;
    detalle += `<p><strong>Promedio por voluntario:</strong> ${promedio.toFixed(2)} árboles</p>`;
    
    document.getElementById("resultado").innerHTML = detalle;
}

function limpiar() {
    document.getElementById("resultado").innerHTML = "";
}