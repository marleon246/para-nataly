let boton = document.getElementById("boton");

boton.addEventListener("click", function(){
    let mensaje = document.getElementById("mensaje");
    mensaje.style.opacity = "1";

    // crear corazones
    for(let i=0;i<20;i++){
        let corazon = document.createElement("div");
        corazon.classList.add("corazon");
        corazon.innerHTML = "💖";

        corazon.style.left = Math.random()*100 + "vw";
        corazon.style.animationDuration = (Math.random()*3+2) + "s";

        document.body.appendChild(corazon);

        setTimeout(()=>{
            corazon.remove();
        },5000);
    }
});