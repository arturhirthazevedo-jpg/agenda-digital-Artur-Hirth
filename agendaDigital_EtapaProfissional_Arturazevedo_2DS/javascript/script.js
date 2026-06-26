console.log("Aplicativo iniciado!");

let totalTarefas = 0;
let inputTarefa = document.getElementById("campoTarefa");

function adicionarTarefa() {

    let tarefa = inputTarefa.value.trim();

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let lista = document.getElementById("listaTarefas");

    let item = document.createElement("li");
    item.innerHTML = "✓ " + tarefa;

    item.onclick = function () {

        if (item.style.textDecoration === "line-through") {
            item.style.textDecoration = "none";
            item.style.opacity = "1";
        } else {
            item.style.textDecoration = "line-through";
            item.style.opacity = "0.6";
        }

    };

    lista.appendChild(item);

    totalTarefas++;
    document.getElementById("contador").textContent = totalTarefas;

    inputTarefa.value = "";
    inputTarefa.focus();
}

// MOSTRAR TELAS

function mostrarTela(tela) {

    let telas = document.querySelectorAll(".tela");

    telas.forEach(function (item) {
        item.classList.remove("ativa");
    });

    document.getElementById(tela).classList.add("ativa");

}

// ALTERAR TEMA

function alterarTema() {

    let escolha = document.getElementById("tema").value;

    if (escolha === "escuro") {

        document.body.classList.add("escuro");
        localStorage.setItem("tema", "escuro");

    } else {

        document.body.classList.remove("escuro");
        localStorage.setItem("tema", "claro");

    }

}

// CARREGAR TEMA SALVO

window.onload = function () {

    let temaSalvo = localStorage.getItem("tema");

    if (temaSalvo === "escuro") {

        document.body.classList.add("escuro");
        document.getElementById("tema").value = "escuro";

    }

};
