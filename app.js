const boton1 = document.querySelector("#btnA1");
const boton2 = document.querySelector("#btnA2");
const boton3 = document.querySelector("#btnA3");
const boton4 = document.querySelector("#btnA4");
const resultado1 = document.querySelector("#a1");
const resultado2 = document.querySelector("#a2");
const resultado3 = document.querySelector("#a3");
const resultado4 = document.querySelector("#a4");

boton1.addEventListener("click", function(event){
    const precio = 8;
    let cantidad = 8;
    const cantidadInicial = cantidad
    const totalInicial = (precio * cantidadInicial)
    cantidad++
    const totalNuevo = precio * cantidad;
    resultado1.innerHTML = `
        <strong>ANTES DEL INCREMENTO</strong><br>
        Precio: ${precio} €<br>
        Cantidad: ${cantidadInicial}<br>
        Total: ${totalInicial} €<br><br>

        <strong>DESPUÉS DEL INCREMENTO</strong><br>
        Precio: ${precio} €<br>
        Cantidad: ${cantidad}<br>
        Total: ${totalNuevo} €
        `;
})

boton2.addEventListener("click", function(event){
    const edad = 18;
    const tieneCarnet = true;

    const esMayordeEdad = edad>=18;
    const puedeConducir = esMayordeEdad && tieneCarnet;

    resultado2.innerHTML=`
        <strong>CONDUCIR</strong>
        Edad: ${edad}<br>
        Tiene carnet: ${tieneCarnet}<br>
        Es mayor de edad: ${esMayordeEdad}<br>
        ¿Puede conducir?: ${puedeConducir}<br>
        `;
    
})

boton3.addEventListener("click", function(event){
    let x = 5;
    const y = x++;
    x = 5;
    const y2 = ++x;
    const resultado1 = x + y * y2;
    const resultado2 = (x + y) * y2; 


    resultado3.innerHTML = `
    <strong>USANDO x++</strong><br>
    x: 6<br>
    y: ${y}<br><br>

    <strong>USANDO ++x (tras reiniciar)</strong><br>
    x: ${x}<br>
    y: ${y2}<br>

    <strong>RESULTADO SIN PARENTESIS</strong><br>
    resultado: ${resultado1}<br>
    <strong>RESULTADO CON PARENTESIS</strong><br>
    resultado: ${resultado2}<br>

`;
})

boton4.addEventListener("click", function(event){
    const resultado = String("El resultado es ");
    const edad = Number(25);

    const concatenacion = resultado + edad;
    const tipoResultado = typeof concatenacion;

    resultado4.innerHTML = `
    <strong>Valor de la concatenacion</strong><br>
    Resultado: ${concatenacion}<br>
    <strong>Tipo del resultado</strong><br>
    Tipo: ${tipoResultado}
    
    `;
})