console.log("js rodou")


let dados = [
    {
        id_aplicativo: "1",
        nome: "Fullmetal Alchemist: Brotherhood",
        genero: "Ação Aventura Fantasia",
        ano: "2009"
    },
    {
        id_aplicativo: "2",
        nome: "Death Note",
        genero: "Suspense Sobrenatural",
        ano: "2006"
    },
    {
        id_aplicativo: "3",
        nome: "Hunter x Hunter",
        genero: "Aventura Shounen",
        ano: "2011"
    },
    {
        id_aplicativo: "4",
        nome: "Attack on Titan",
        genero: "Ação Drama Fantasia",
        ano: "2013"
    },
    {
        id_aplicativo: "5",
        nome: "Steins;Gate",
        genero: "Ficção Científica Suspense",
        ano: "2011"
    }
]


let respostaMap = dados.map(filme => `
        <tr>
            <td>${filme.nome}</td>
            <td>${filme.genero}</td>
            <td>${filme.ano}</td>
        </tr>
    `).join("")

    console.log(respostaMap)

const tabelaCorpo = document.getElementById("tabela-corpo")
tabelaCorpo.innerHTML = respostaMap
console.log("resposta map")
