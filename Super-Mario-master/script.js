//Variáveis
const musica = document.getElementById('minhaMusica');
const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const nuvens = document.querySelector('.nuvens');
let gameover = false;
let score = 0;


//Pulo
const jump = () => {
    if(gameover) return; // Impede pulo após game over
    mario.classList.add('jump');
    setTimeout(() =>{
        mario.classList.remove('jump');

    }, 500);
}
//Piper
const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const nuvensPosition = nuvens.offsetLeft;
    if(pipePosition <= 120 && pipePosition > 0 && mario.classList.contains('jump') === false){
        //Game over
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;
        nuvens.style.animation = 'stoped';
        nuvens.style.left = `${nuvensPosition}px`;

        mario.src = './IMGS/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        clearInterval(loop);
        gameover = true;
        console.log(gameover)
    }
})

//Contador de pontos
const scoreLoop = setInterval(() => {
    if(gameover === false){
        document.querySelector('.pontos').innerHTML = `Pontos: ${score}`;
        score++;
    } else {
        clearInterval(scoreLoop);
    }
}, 80);


//Ação Para pular
document.addEventListener('keydown',jump);

function reset(){
    window.location.reload();
}

// Função para mostrar a página selecionada e esconder as outras
        function showPage(pageId) {
            // Pega todas as seções de página
            const pages = document.querySelectorAll('.page-section');
            
            // Itera sobre cada seção
            pages.forEach(page => {
                // Remove a classe 'active' de todas as seções
                page.classList.remove('active');
            });
            
            // Adiciona a classe 'active' apenas à seção com o ID correto
            const activePage = document.getElementById(pageId + '-page');
            if (activePage) {
                activePage.classList.add('active');
            }
        }