let NumeroSecreto=0;
let numIntentos=0;
let listaNumeros=[];
let numeroMaximo=10;
condicionesInciales();


function asignarTextoElemento(elemento,texto){
    let elementoHtml= document.querySelector(elemento);
    elementoHtml.innerHTML = texto;    
    return;
}

function generarNumeroAleatorio(){
    let numeroGenerado=Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumeros);
    if(listaNumeros.length==numeroMaximo){
        listaNumeros=[];
    }else{
        //numero en lista
        if(listaNumeros.includes(numeroGenerado)){
            return generarNumeroAleatorio();
        }else{
            //numero no esta en lista
            listaNumeros.push(numeroGenerado);
            return numeroGenerado;
        }
    }
    
} 

function verificarIntento(){
    let numeroUsuario=parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroUsuario);
    console.log(NumeroSecreto);
    if(numeroUsuario===NumeroSecreto){
        asignarTextoElemento('p',`Acertaste el numero secreto en ${numIntentos} ${(numIntentos==1)?'intento':'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        //usuario no acecierta

        if(numeroUsuario<NumeroSecreto){
            asignarTextoElemento('p','El numero secreto es mayor');

        }else{
            asignarTextoElemento('p','El numero secreto es menor');
        }
        numIntentos++;
        limpiarCaja();
    }

}

function condicionesInciales(){
    asignarTextoElemento('h1','Juego del numero secreto');
    asignarTextoElemento('p',`Adivina el numero secreto entre 1 y ${numeroMaximo}`);
    NumeroSecreto=generarNumeroAleatorio();
    numIntentos=1;
}

function reiniciarJuego(){
    limpiarCaja();
    condicionesInciales();  
    document.getElementById('reiniciar').setAttribute('disabled',true);
    
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value='';
}