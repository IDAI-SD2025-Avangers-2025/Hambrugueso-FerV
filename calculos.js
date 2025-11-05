var formulario = document.getElementById("calcularPrecio");

function Calcular() {
    // alert('Si funciona mi boton')

    var cantidad = document.getElementById("cantidad").value;

    // var cantidad = document.getElementById("cantidad").value;


    // alert("Variable formulario: " + formulario
    //     + "Variable cantidad " + cantidad);
    // var tamano = document.getElementsByName("tam").value;

    // var tamChico = document.getElementById("chico").value;

var cantidad = formulario.cantidad.value;

var tamano = formulario.tam.value;

var pan = formulario.pan.value;


    // alert(tamano);



    var total = 0

    alert(tamano)

    if(tamano == "chico")
    {
    total = 100;
    }
    else if(tamano == "mediano")
    {
    total = 150;
    }
    else if(tamano == "grande")
    {
    total = 200;
    }
    else{
        alert("Elige algo");
    }

    alert(pan)

    if(pan == "integral")
{
    total = total + 25
}
else if(pan == "blanco")
{
    total = total + 30
}
else if(pan == "papa")
{
    total = total + 40
}
else if(pan == "parmesano")
{
    total = total + 20
}
else{
    alert("elige un pan");
    return;
}




    if (formulario.tomate.checked) 
    {
        total += 10;
    }

    if (formulario.cebollas.checked) 
    {
        total += 10;
    }

    if (formulario.tocino.checked)  
    {
        total += 10;
    }

    if (formulario.queso-blanco.checked) 
    {
        total += 10;
    }

    if (formulario.queso-amarillo.checked) 
    {
        total += 10;
    }

    if (formulario.pina.checked) 
    {
        total += 10;
    }

    if (formulario.salami.checked) 
    {
        total += 10;
    }

    if (formulario.jamon.checked) 
    {
        total += 10;
    }

    if (formulario.chile.checked) 
    {
        total += 10;
    }

    if (formulario.pulpo.checked) 
    {
        total += 10;
    }

    if (formulario.combo.value == "Si")
    {
        total += 75;
    }





    formulario.total.value = total * cantidad;

    document.getElementById

}

// var pan = formulario.pan.value;

// alert(pan);

// var total = 0

// if(pan == "integral")
// {
//     total = total + 25
// }
// else if(pan == "blanco")
// {
//     total = total + 30
// }
// else if(pan == "papa")
// {
//     total = total + 40
// }
// else if(pan == "parmesano")
// {
//     total = total + 20
// }

// formulario.total.value = total
// document.getElementById

// var combo = formulario.combo.value;

// alert(combo);

// if







