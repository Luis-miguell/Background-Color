interface coloresMolde{
    rojo: number,
    verde: number,
    azul: number
}

function cambiarFondo(r : number, g : number, b : number):string{
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    return `Color: rgb(${r}, ${g}, ${b})`
}

function cambiar(){

    let colores:coloresMolde = {rojo: 0,verde: 0,azul: 0}

    let con:number = 0;

    while(con < 3){
        const entrada = Object.keys(colores)[con];
        const rColor = prompt(`Ingresa un número entre 0 y 255 para la potencia del color ${entrada}: `) || 0;
        const numerado = Number(rColor);

        if(isNaN(numerado) || (numerado < 0 || numerado > 255)){
            alert(`Valor invalido para el color ${entrada}`);
            continue;
        } else {
            colores[entrada as keyof coloresMolde] = numerado;
            con++;
        }
    }

    console.log(cambiarFondo(colores.rojo, colores.verde, colores.azul))

}