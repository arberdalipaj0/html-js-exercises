const textBox=document.getElementById("textBox");
const toFarenhait=document.getElementById("radioButton1");
const toCelcius=document.getElementById("radioButton2");
const result=document.getElementById("result");
let temp;




function convert() {
    if(toFarenhait.checked) {
        temp=textBox.value  ;
        temp=Number(temp);
        temp=temp * 9 / 5 + 32;
        result.textContent=temp + "Farenhait";
    
       
    }else if(toCelcius.checked) {
        temp=textBox.value  ;
        temp=Number(temp);
        temp=(temp-32) * (5/9);
        result.textContent=temp + " Grade Celcius";

    }else{
        result.textContent=`Select a unit`;
    }
}