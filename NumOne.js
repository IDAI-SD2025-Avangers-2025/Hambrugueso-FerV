var formulario = document.getElementById("calcularPrecio");

function Calcular() {
    // alert('Si funciona mi boton')

    var cantidad = document.getElementById("cantidad").value;
    // alert("Variable formulario: " + formulario
    //     + "Variable cantidad " + cantidad);
    // var tamano = document.getElementsByName("tam").value;

    // var tamChico = document.getElementById("chico").value;

var tamano = formulario.tam.value;


    alert(tamano);



    var total = 0 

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
    total = 200
    }



    formulario.total.value = total;
    document.getElementById

}