function caluladora() {
    let personas = parseInt(document.getElementById("numPersonas").value);
    let consumo = parseFloat(document.getElementById("numLitros").value);
    let resultado = document.getElementById("resultado");
    let recs = document.getElementById("recs");

    if (isNaN(personas) || isNaN(consumo) || personas <= 0 || consumo <= 0) {
        resultado.innerHTML = "Por favor, ingrese valores válidos.";
        recs.innerHTML = "";
        return;
    }

    let consumoDiario = personas * consumo;
        consumoDiario.toFixed(2);
    let consumoSemanal = consumoDiario * 7;
        consumoSemanal.toFixed(2);
    let consumoMensual = consumoDiario * 30;
        consumoMensual.toFixed(2);

    resultado.innerHTML = "Consumo Diario: " + consumoDiario.toFixed(2) + " litros<br>" +
                          "Consumo Semanal: " + consumoSemanal.toFixed(2) + " litros<br>" +
                          "Consumo Mensual: " + consumoMensual.toFixed(2) + " litros<br>";

    let mensajeRecomendacion = "";

    if (consumo < 50) {
        mensajeRecomendacion = "<strong>Consumo Bajo:</strong> Su consumo diario por persona está por debajo del promedio. ¡Excelente uso eficiente del agua!";
    } else if (consumo >= 50 && consumo <= 100) {
        mensajeRecomendacion = "<strong>Consumo Regular:</strong> Su consumo se encuentra dentro de los parámetros recomendados por persona.";
    } else {
        mensajeRecomendacion = "<strong>Consumo Alto:</strong> Su consumo excede la recomendación diaria (100 litros por persona). Se sugiere tomar medidas para reducir el consumo de agua.";
    }

    recs.innerHTML = mensajeRecomendacion;
}

const boton = document.getElementById("btn-calcular");
boton.addEventListener("click", caluladora);

const botonLimpiar = document.getElementById("btn-limpiar");
botonLimpiar.addEventListener("click", function () {
    document.getElementById("numPersonas").value = "";
    document.getElementById("numLitros").value = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("recs").innerHTML = "";
});