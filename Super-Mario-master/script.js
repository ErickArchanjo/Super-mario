//Funções
const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const jump = () => {
    mario.classList.add('jump');
    setTimeout(() =>{
        mario.classList.remove('jump');

    }, 500);
}
//Piper
const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft; 
    if(pipePosition <= 120 && pipePosition > 0 && mario.classList.contains('jump') === false){
        //Game over
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.src = './IMGS/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        clearInterval(loop);
    }
})
//Controle do áudio
const musica = document.getElementById('minhaMusica');


//Ação Para pular
document.addEventListener('keydown',jump);

function reset(){
    window.location.reload();
}

