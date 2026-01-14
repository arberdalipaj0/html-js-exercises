const display=document.getElementById("display");

function appendToDisplay(input) {
display.value+=input;  //Pra value qe do mar display eshte aq inpute sa fut.
}

function clearDisplay() {
    display.value=" ";  //Pra kur ben clear sdo shfaqet asgje.
}

function calculate() {
    display.value=eval(display.value);
}