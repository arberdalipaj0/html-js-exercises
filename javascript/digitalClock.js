function updateClock() {
    const now=new Date();  //Marrim daten aktuale
    const hours=now.getHours().toString().padStart(2,0);   //Perdorim padstart ne menyre qe oret minutat sekondat te jene me 0(psh 09:03 am)
    const minutes=now.getMinutes().toString().padStart(2,0);
    const seconds=now.getSeconds().toString().padStart(2,0);
    document.getElementById("clock").textContent=`${hours} : ${minutes}: ${seconds}`
}

updateClock();   //Do te tregonte oren aktuale.

//Per te bere update oren cdo sekond ne ekran
setInterval(updateClock,1000);