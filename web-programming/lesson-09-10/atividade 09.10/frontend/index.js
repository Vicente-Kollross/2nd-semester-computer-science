console.log("rodando")
const tabelaCorpo = document.getElementById("tabelaCorpo")

function getFilmes(){
    console.log("get em filmes")
    fetch("http://localhost/atividade%2009.10/backend/get-filmes.php")
    .then(response => response.json())
    .then(data => {populate(data)})
}

function populate(data){
    console.log("populate")
    tabelaCorpo.innerHTML = data.map(item => `
        <tr>
            <td>${item.titulo}</td>
            <td>${item.ano_lancamento}</td>
            <td>${item.diretor}</td>
            <td>${item.genero}</td>
            <td>${item.nota}</td>
        </tr>
    `).join("")
}

getFilmes()