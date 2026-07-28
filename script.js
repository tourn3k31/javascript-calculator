const display = document.getElementById("display");

function append(value){

    display.value += value;

}

function clearDisplay(){

    display.value="";

}

function backspace(){

    display.value=display.value.slice(0,-1);

}

function calculate(){

    try{

        if(display.value==="")
            return;

        if(display.value.includes("/0")){

            display.value="Cannot divide by zero";

            return;

        }

        display.value = Function('"use strict"; return (' + display.value + ')')();

    }

    catch{

        display.value="Error";

    }

}
