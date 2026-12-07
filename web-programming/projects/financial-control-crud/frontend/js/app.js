const tabela = document.getElementById("tabelaCorpo");

function carregarDados() {
  fetch("http://localhost:8000/backend/listar.php")
    .then(response => response.json())
    .then(dados => {
      tabela.innerHTML = dados.map(item => `
        <tr data-id="${item.id}">
          <td>${item.id}</td>
          <td>${item.descricao}</td>
          <td>${item.valor}</td>
          <td class="${item.tipo}">${item.tipo}</td>
          <td>${item.categoria}</td>
          <td>${item.data}</td>
          <td>
            <button onclick="editar(this)">Atualizar</button>
            <button class="excluir" onclick="deletar(this)">Excluir</button>
          </td>
        </tr>
      `).join("");

      calcularValores(dados);
    }).catch(erro => console.error(erro));
}

function calcularValores(dados) {
  let entradas = 0;
  let saidas = 0;

  for (let i = 0; i < dados.length; i++) {
    if (dados[i].tipo == "entrada") {
      entradas = entradas + Number(dados[i].valor);
    } else {
      saidas = saidas + Number(dados[i].valor);
    }
  }

  document.getElementById("totalEntradas").textContent = "R$ " + entradas;
  document.getElementById("totalSaidas").textContent = "R$ " + saidas;
  document.getElementById("saldo").textContent = "R$ " + (entradas - saidas);
}

function cadastrar() {
  const dados = {
    descricao: document.getElementById("descricao").value,
    valor: document.getElementById("valor").value,
    tipo: document.getElementById("tipo").value,
    categoria: document.getElementById("categoria").value,
    data: document.getElementById("data").value
  };

  fetch("http://localhost:8000/backend/inserir.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  })
    .then(response => response.json())
    .then(resposta => {
      if (resposta.erro) {
        alert(resposta.erro);
        return;
      }

      document.getElementById("descricao").value = "";
      document.getElementById("valor").value = "";
      document.getElementById("categoria").value = "";
      document.getElementById("data").value = "";

      carregarDados();
    }).catch(erro => console.error(erro));
}

document.getElementById("botaoCadastrar").onclick = cadastrar;

function editar(botao) {
  const linha = botao.closest("tr");
  const id = linha.dataset.id;

  const novaDescricao = prompt("Nova descricao:", linha.children[1].textContent);
  if (novaDescricao === null) return;

  const novoValor = prompt("Novo valor:", linha.children[2].textContent);
  if (novoValor === null) return;

  fetch("http://localhost:8000/backend/atualizar.php", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: id,
      descricao: novaDescricao,
      valor: novoValor
    })
  })
    .then(response => response.json())
    .then(resposta => {
      if (resposta.erro) {
        alert(resposta.erro);
        return;
      }

      carregarDados();
    }).catch(erro => console.error(erro));
}

function deletar(botao) {
  const id = botao.closest("tr").dataset.id;

  if ( !confirm("Excluir este registro?") ) return;

  fetch("http://localhost:8000/backend/excluir.php", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: id })
  })
    .then(response => response.json())
    .then(resposta => {
      if (resposta.erro) {
        alert(resposta.erro);
        return;
      }

      carregarDados();
    }).catch(erro => console.error(erro));
}

carregarDados();