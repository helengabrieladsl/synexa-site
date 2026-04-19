const url = "https://script.google.com/macros/s/AKfycbxl5RrbKrZaV1kLD0yRA2G9y4gEFiOp-thM5rm-d24utIJjwzQ6Es4QagOaw_4JWh0v2g/exec";

function enviar() {

  const botao = document.querySelector("button");

  botao.disabled = true;
  botao.innerText = "Enviando...";

  const dados = new URLSearchParams();

  dados.append("tipo","relatorio");
  dados.append("autor", document.getElementById("nome").value);
  dados.append("setor", document.getElementById("setor").value);
  dados.append("titulo", document.getElementById("funcao").value);
  dados.append("descricao", document.getElementById("atividades").value);
  dados.append("local", document.getElementById("observacoes").value);
  dados.append("data", new Date().toISOString().split("T")[0]);

  fetch(url,{
    method:"POST",
    body:dados,
    headers:{
      "Content-Type":"application/x-www-form-urlencoded"
    }
  })
  .then(res=>res.text())
  .then(resposta=>{

    if(resposta==="ok"){
      alert("Relatório enviado com sucesso!");
      document.getElementById("relatorio-form").reset();
    }else{
      alert("Erro: "+resposta);
    }

    botao.disabled=false;
    botao.innerText="Enviar Relatório";

  })
  .catch(erro=>{

    alert("Erro ao enviar relatório");
    console.error(erro);

    botao.disabled=false;
    botao.innerText="Enviar Relatório";

  });

}
