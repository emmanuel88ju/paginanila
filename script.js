function buscarServicio() {
    let input = document.getElementById("buscar").value.toLowerCase();
    let servicios = document.getElementsByClassName("servicio");
    let lista = document.getElementById("lista-servicios");
    let hayResultados = false;

    for (let i = 0; i < servicios.length; i++) {
        let texto = servicios[i].innerText.toLowerCase();
        if (texto.includes(input) && input.trim() !== "") {
            servicios[i].style.display = "block";
            servicios[i].style.textAlign = "center"; // 👈 centra el texto
            servicios[i].style.margin = "0 auto"; // 👈 centra el bloque
            hayResultados = true;
        } else {
            servicios[i].style.display = "none";
        }
    }

    // Mostrar la lista solo si hay resultados
    lista.style.display = hayResultados ? "flex" : "none";
    lista.style.flexDirection = "column";
    lista.style.alignItems = "center"; // 👈 centra todos los resultados
}