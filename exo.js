
  
function valider(){
   
    const log1=document.getElementById("log1");
    var log2=document.getElementById("log2");
    if(log1.value==log2.value){
        console.log("correct");
        log1.style.backgroundColor="green";
        log2.style.backgroundColor="green";
    }
    else{
        console.log("incorrect");
        log1.style.backgroundColor="red";
        log2.style.backgroundColor="red";
    }
}