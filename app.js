//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

function checarCampoNome() {
    let inputAmigo = document.getElementById('amigo').value;
    let botaoAdicionar = document.getElementsByClassName('button-add')[0];

    if (inputAmigo.trim() !== "") {
        botaoAdicionar.style.backgroundColor = '#fe652b';
    }
    else{
        botaoAdicionar.style.backgroundColor = '#c4c4c4';
    }
}
function adicionarAmigo() {
    let inputAmigo = document.getElementById('amigo').value;
    let listaAmigos = document.getElementById('listaAmigos');
    if (inputAmigo.trim() !== "") {
        let novoItem = document.createElement('li');
        novoItem.textContent = inputAmigo;
        listaAmigos.appendChild(novoItem);
        document.getElementById('amigo').value = "";
        checarCampoNome(); // Reseta a cor do botão após adicionar
    }
    else {
        alert("Por favor, insira um nome válido.");
    }   
}

function sortearAmigo(){
    let listaAmigos = document.getElementById('listaAmigos').getElementsByTagName('li');
    let resultadoSorteio = document.getElementById('resultado');
    if(listaAmigos.length < 2){
        alert("Adicione pelo menos dois amigos para sortear.");
        return;
    }
    let nomes = [];
    for(let i = 0; i < listaAmigos.length; i++){
        nomes.push(listaAmigos[i].textContent);
    }
    let sorteio = {};
    let nomesDisponiveis = [...nomes];
    for(let i = 0; i < nomes.length; i++){
        let index;
        do {
            index = Math.floor(Math.random() * nomesDisponiveis.length);
        } while(nomesDisponiveis[index] === nomes[i] && nomesDisponiveis.length > 1);
            sorteio[nomes[i]] = nomesDisponiveis[index];
            nomesDisponiveis.splice(index, 1);
    }
    resultadoSorteio.innerHTML = "<h3>Resultado do Sorteio:</h3>";  
    for(let amigo in sorteio){
        resultadoSorteio.innerHTML += `<p><strong>${amigo}</strong> tirou <strong>${sorteio[amigo]}</strong></p>`;
    }
    alert("Sorteio realizado! Veja o resultado na tela.");      
}

document.getElementById('amigo').addEventListener('input', checarCampoNome);
adicionarAmigo();
sortearAmigo();
