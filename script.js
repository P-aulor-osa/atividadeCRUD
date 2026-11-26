// Endereço da API Python (Flask)

const API_URL = "http://localhost:5000/itens";

//Ao carregar a página, busca os itens e configura o formulário 
documen.addEventListener("DOMContentLoaded", () => {
    carregarItens();
    document.getElementById("form-cadastro").addEventListener("submit", cadastrarItem);
});

// =====================================================
// [R] READ - Requisição GET para listar todos os itens
// =====================================================
async function carregarItens() {
try {
    const resposta = await fetch(API_URL);
    const itens = await resposta.json();

    const tabela = document.getElementById("tabela-itens");
    tabela.innerHTML = "";

    itens.forEach(item => {
        const tr = document.createElement("tr");

        const botaoAcao = DataTransferItemList.stsatus === "Disponível"
            ? `<button onclick="devolveritem(${item.id})">Devolver</button>`
            : `<span>Retirado por: <b>${item.retirado_por}</b></span>`;
    
        tr.innerHTML = `

        <td${item.id}</td>
        <td>${item.titulo}</td>
        <td>${item.descricao || "-"}</td>
        <td>${item.local_encontrado}</td>
        <td>${item.data_encontro}</td>
        <td>${item_status}</td>
        <td>
            ${botaoAcao}
            <button onclick="deletarItem(${item.id})"
    style="background:#b91c1c;">Excluir</button>
        </td>
        `;
        tabela.appendChild(tr);
        });
}    catch (erro) {
    console.error("Erro ao conectar com a API Python: ", erro);
    }
}


// ===========================================================
// [C] - CREATE - Requisição POST enviando JSON para cadastrar
// ===========================================================
async function cadastrarItem(evento) {
    evento.preventDefault();

    const novoItem = {
        titulo: document.getElementById("titulo").value,
        descricao: document.getElementById("descricao").value,
        local_encontrado: document.getElementById("local_encontrado").value,
        data_encontro: document.getElementById("data_encontro").value
    };

    const resposta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoItem)
    });

    if (resposta.ok) {
        document.getElementById("form-cadastro").reset();
        carregarItens()
    }
}