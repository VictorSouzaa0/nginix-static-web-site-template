// Criação das variáveis, utiliza-se do document. por ser local
const form = document.querySelector("form");
const inputTarefas = document.getElementById("inputTarefas");
const tarefas = document.getElementById("listaTarefas");
const msg = document.getElementById("mensagem");
const countTask = document.getElementById("count");

const filtro = document.getElementById("filtro");

// Criação de variáveis let pois elas acabam dentro das {} 
let minhasTarefas = []; // Cria um array para as tarefas
carregarDoStorage();
renderTasks();

// Cria uma função, ou seja, um objeto primário para salvar os dados no array minhasTarefas
function salvarStorage() {
    // Transforma o localStorage em um JSON de minhas Tarefas
    localStorage.setItem("tasks", JSON.stringify(minhasTarefas));
    
    // localStorage.setItem("completedTasks", JSON.stringify(minhasTarefas.filter(function(complete){
    //     return complete.concluida === true;
    // })));

    // localStorage.setItem("pendentTasks", JSON.stringify(minhasTarefas.filter(function(pendent){
    //     return pendent.concluida === false;
    // })))

}

// Cria uma função que pega itens do localStorage
function carregarDoStorage() {
    //Função que busca os dados salvos no navegador
    const dados = (localStorage.getItem("tasks"));
    // Se os dados = true ele converte o JSON de volta para um objeto
    if(dados) {
        minhasTarefas = JSON.parse(dados);
    }
 }


// Cria uma função para renderizar e atualizar as tarefas
function renderTasks() {
    
    tarefas.innerHTML = "";
    
    let tarefasFiltradas = minhasTarefas;

    if (filtro.value === "concluidas") {
        tarefasFiltradas = minhasTarefas.filter(item => item.concluida);
    }

    else if (filtro.value === "pendentes") {
        tarefasFiltradas = minhasTarefas.filter(item => !item.concluida);
    }

    
    // Faz com que o countTask que vai para O HTML seja a mesma coisa que o número de tarefas
    countTask.textContent = minhasTarefas.length

    // Cria um método que permite executar funções para cada item do array
    tarefasFiltradas.forEach((item, index) => {
        const li = document.createElement("li")
        
        // Cria o elemento task para mostrar o que o usuário escreveu de tarefa
        const task = document.createElement("span")
        task.textContent = item.texto;
        
        
        // Cria o botão excluir e exporta como uma classe para poder ser estilizada no CSS
        const btnExclude = document.createElement("button")
        btnExclude.textContent = "Excluir";
        btnExclude.classList.toggle("excluir");
        
        // Cria o botão concluir e exporta como uma classe para poder ser estilizada no CSS
        const btnConclude = document.createElement("button")
        btnConclude.textContent = "Concluir";
        btnConclude.classList.toggle("concluir");
        
        if(item.concluida === true){
            task.classList.toggle("textTask");
        }
        
        // Cria o evento do botão onde ao ser clicado o botão vai remover a tarefa criada e atualizar os objetos
        btnExclude.addEventListener("click", function() {
            minhasTarefas.splice(index, 1);
            salvarStorage();
            renderTasks();
        });
        
        // Cria o evento do botão onde ao ser clicado o botão vai exportar uma classe para adicionar o risco no CSS
        btnConclude.addEventListener("click", function() {
            item.concluida = !item.concluida;
            salvarStorage();
            renderTasks();
        });
        
        // Adiciona os elementos no li do HTML, montando a estrutura de acordo com a ordem da lista de tarefa
        li.appendChild(task); // Isso chama no HTML o filho task
        li.appendChild(btnConclude);
        li.appendChild(btnExclude);
        
        tarefas.appendChild(li);
        console.log(minhasTarefas)

        
    });
}

filtro.addEventListener("change",renderTasks);


form.addEventListener("submit", function (e) {
    
    e.preventDefault(); // Não permite que o submit fique recarregando a página

    // Esse if permite ver se o usuário não está enviando uma tarefa vazia, o trim serve para remover espaços vazios
    if(inputTarefas.value.trim() === "") {
        alert("Preencha o campo para adicionar uma tarefa!");
        return; // Return para que depois de barrado ele volte para o inicio do form verificando de novo, não precisando de um else
    }
    msg.textContent = "Tarefa adicionada!";
    msg.classList.toggle("mensagem");
    setTimeout(() => {
        msg.textContent = "";
    }, 3000); // Permite que a mensagem fique 3 segundos depois apagando a mesma
    

    minhasTarefas.push({
        texto: inputTarefas.value,
        concluida: false
    });

    salvarStorage();
    renderTasks();

    form.reset();
});
