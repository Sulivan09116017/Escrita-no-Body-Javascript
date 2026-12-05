const paragrafo = document.getElementById("paragrafo");
const fila = [];
document.addEventListener("keydown", (event)=>{
   
    if(event.key != "Backspace" && event.keyCode >=33 && event.keyCode <= 255)
    {        
        fila.push(event.key);      
    }
    if(event.key == "Backspace")
    {
        fila.pop();
    }
    if(event.key == " ")
    {
          fila.push(" ");  
    }
    paragrafo.textContent = "";
    for(let i = 0; i<fila.length; i++){
            paragrafo.textContent += fila[i];
        } 
    
    
});