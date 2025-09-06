function cambiarFondo(r, g, b) {
    document.body.style.backgroundColor = "rgb(".concat(r, ", ").concat(g, ", ").concat(b, ")");
    return "Color: rgb(".concat(r, ", ").concat(g, ", ").concat(b, ")");
}
function cambiar() {
    var colores = { rojo: 0, verde: 0, azul: 0 };
    var con = 0;
    while (con < 3) {
        var entrada = Object.keys(colores)[con];
        var rColor = prompt("Ingresa un n\u00FAmero entre 0 y 255 para la potencia del color ".concat(entrada, ": ")) || 0;
        var numerado = Number(rColor);
        if (isNaN(numerado) || (numerado < 0 || numerado > 255)) {
            alert("Valor invalido para el color ".concat(entrada));
            continue;
        }
        else {
            colores[entrada] = numerado;
            con++;
        }
    }
    console.log(cambiarFondo(colores.rojo, colores.verde, colores.azul));
}