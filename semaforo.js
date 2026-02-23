//criando uma função
function verde(){
    //obter elemento com DOM
    let semaforo = document.getElementById("semaforo");
    let mensagem = document.getElementById("mensagem");

    //alterando mensagem do h1
    mensagem.textContent = "Semáforo Verde, pode acelerar!";

    //alterar propriedades do css
    semaforo.style.backgroundColor = "rgb(23, 195, 0)";
}
function amarelo(){
    let semaforo = document.getElementById("semaforo");
    let mensagem = document.getElementById("mensagem");
    mensagem.textContent = "Semáforo Amarelo, atenção!";
    semaforo.style.backgroundColor = "rgb(255, 243, 20)";
    semaforo.style.color = "black"
}
function vermelho(){
    let semaforo = document.getElementById("semaforo");
    let mensagem = document.getElementById("mensagem");
    mensagem.textContent = "Semáforo Vermelho, pare!";
    semaforo.style.backgroundColor = "rgb(253, 31, 31)";
}
function limpar(){
    let semaforo = document.getElementById("semaforo");
    let mensagem = document.getElementById("mensagem");
    mensagem.textContent = "Esperando Mensagem";
    semaforo.style.backgroundColor = "white";
}
let intervaloAutomatico;

function automatico() {
    // Limpa qualquer execução anterior para não sobrepor tempos
    clearTimeout(intervaloAutomatico);

    // Começa no Verde
    verde();

    // Após 10 segundos, muda para o Amarelo
    intervaloAutomatico = setTimeout(() => {
        amarelo();

        // Após 3 segundos no Amarelo, muda para o Vermelho
        intervaloAutomatico = setTimeout(() => {
            vermelho();

            // Após 10 segundos no Vermelho, reinicia o ciclo
            intervaloAutomatico = setTimeout(automatico, 10000);

        }, 3000);

    }, 10000);
}

// Opcional: Ajustar a função limpar para parar o automático
const limparOriginal = limpar;
limpar = function() {
    clearTimeout(intervaloAutomatico);
    limparOriginal();
}