let acoes = [], ideias = [], atividades = [];
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxl5RrbKrZaV1kLD0yRA2G9y4gEFiOp-thM5rm-d24utIJjwzQ6Es4QagOaw_4JWh0v2g/exec";

function trocarAba(id, botao){
    document.querySelectorAll(".section").forEach(sec=>sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    document.querySelectorAll(".tab").forEach(tab=>tab.classList.remove("active"));
    botao.classList.add("active");
}

function verificarTipo(){
    const tipo = document.getElementById("tipoCadastro").value;
    const campoSenha = document.getElementById("campoSenha");
    campoSenha.style.display = (tipo==="ideia") ? "none" : "block";
}

async function salvar(){

    const tipo = document.getElementById("tipoCadastro").value;
    const senha = document.getElementById("senha")?.value || "";

    if(tipo==="acao" && senha!=="gestor"){
        alert("Somente o gestor pode cadastrar ações.");
        return;
    }

    if(tipo==="atividade" && senha!=="lider"){
        alert("Somente líderes podem cadastrar atividades.");
        return;
    }

    const dados = new URLSearchParams();

    dados.append("tipo", tipo);
    dados.append("autor", document.getElementById("nomePessoa").value);
    dados.append("setor", document.getElementById("setor").value);
    dados.append("titulo", document.getElementById("titulo").value);
    dados.append("data", document.getElementById("data").value);
    dados.append("local", document.getElementById("local").value);
    dados.append("descricao", document.getElementById("descricao").value);

    try{

        const res = await fetch(SCRIPT_URL,{
            method:"POST",
            body:dados,
            headers:{"Content-Type":"application/x-www-form-urlencoded"}
        });

        const texto = await res.text();

        if(texto!=="ok"){
            alert("Erro: "+texto);
            return;
        }

        alert("Cadastro realizado com sucesso!");

        document.querySelectorAll("input,textarea,select")
        .forEach(i=>i.value="");

        carregarAcoes();
        carregarIdeias();
        carregarAtividades();

    }catch(err){
        console.error(err);
        alert("Erro ao salvar.");
    }
}

async function carregarAcoes(){

    const res = await fetch(SCRIPT_URL+"?tipo=acao");
    const dados = await res.json();

    acoes = dados.map(l=>({

        autor: l.autor || "",
        titulo: l.titulo || "",
        setor: l.setor || "",
        data: l.data ? new Date(l.data).toLocaleDateString("pt-BR") : "",
                          local: l.local || "",
                          descricao: l.descricao || ""

    }));

    renderAcoes(acoes);
    renderCalendario();
}

async function carregarIdeias(){

    const res = await fetch(SCRIPT_URL+"?tipo=ideia");
    const dados = await res.json();

    ideias = dados.map(l=>({
        autor:l.autor||"",
        titulo:l.titulo||"",
        setor:l.setor||"",
        descricao:l.descricao||""
    }));

    renderIdeias();
}

async function carregarAtividades(){

    const res = await fetch(SCRIPT_URL+"?tipo=atividade");
    const dados = await res.json();

    atividades = dados.map(l=>({
        autor:l.autor||"",
        titulo:l.titulo||"",
        setor:l.setor||"",
        data:l.data ? new Date(l.data).toLocaleDateString("pt-BR") : "",
                               descricao:l.descricao||""
    }));

    renderSetores();
}

function renderAcoes(lista){

    const c=document.getElementById("listaAcoes");
    c.innerHTML="";

    lista.forEach(a=>{

        c.innerHTML+=`
        <div class="card">
        <b>${a.titulo}</b>
        <div class="info">
        👤 ${a.autor}<br>
        🏢 ${a.setor}<br>
        📅 ${a.data}<br>
        📍 ${a.local}
        </div>
        <p>${a.descricao}</p>
        </div>
        `;

    });

    document.getElementById("contadorAcoes").innerText = lista.length;
}

function renderCalendario(){

    const c = document.getElementById("listaCalendario");
    c.innerHTML = "";

    const porData = {};

    acoes.forEach(a=>{

        if(!a.data) return;

        if(!porData[a.data]){
            porData[a.data] = [];
        }

        porData[a.data].push(a);

    });

    Object.keys(porData).sort().forEach(d=>{

        c.innerHTML+=`
        <div class="card">
        <b>📅 ${d}</b>
        <ul>
        ${porData[d].map(e=>`<li>${e.titulo}</li>`).join("")}
        </ul>
        </div>
        `;

    });

}

function renderIdeias(){

    const c=document.getElementById("listaIdeias");
    c.innerHTML="";

    ideias.forEach(i=>{

        c.innerHTML+=`
        <div class="card">
        <b>${i.titulo}</b>
        <div class="info">
        👤 ${i.autor}<br>
        🏢 ${i.setor}
        </div>
        <p>${i.descricao}</p>
        </div>
        `;

    });
}

function renderSetores(){

    const c=document.getElementById("listaSetores");
    c.innerHTML="";

    atividades.forEach(a=>{

        c.innerHTML+=`
        <div class="card">
        <b>${a.titulo}</b>
        <div class="info">
        👤 ${a.autor}<br>
        🏢 ${a.setor}<br>
        📅 ${a.data}
        </div>
        <p>${a.descricao}</p>
        </div>
        `;

    });
}

function filtrarSetor(){

    const setor=document.getElementById("filtroSetor").value;

    if(setor==="todos"){
        renderAcoes(acoes);
        return;
    }

    renderAcoes(acoes.filter(a=>a.setor===setor));
}

document.addEventListener("DOMContentLoaded", ()=>{

    carregarAcoes();
    carregarIdeias();
    carregarAtividades();

    document.getElementById("tipoCadastro")
    .addEventListener("change", verificarTipo);

});
