// Produtos iniciais da ficha (IDs 1 a 4)
let produtos = [
    { id: 1, nome: "Suco de caju", categoria: "Bebidas", sabor: "Caju", preco: 8, desconto: 0 },
    { id: 2, nome: "Suco de uva", categoria: "Bebidas", sabor: "Uva", preco: 10, desconto: 20 },
    { id: 3, nome: "Sanduíche natural", categoria: "Lanches", sabor: "Frango", preco: 12, desconto: 25 },
    { id: 4, nome: "Salada de frutas", categoria: "Sobremesas", sabor: "Frutas variadas", preco: 9, desconto: 0 }
];

// Próximo ID a ser usado no cadastro
let proximoId = 5;

// Área da página onde os cards aparecem
const listaCards = document.querySelector("#lista-cards-produtos");

// Mostra cada produto do array como um card do Bootstrap
function mostrarProdutos() {
    // Limpa a área antes de montar, para não duplicar os cards
    listaCards.innerHTML = "";

    for (const produto of produtos) {
        // Coluna do grid (1 card por linha no celular, mais colunas no computador)
        const coluna = document.createElement("div");
        coluna.classList.add("col");

        // Card do Bootstrap
        const card = document.createElement("div");
        card.classList.add("card");

        // Corpo do card
        const corpo = document.createElement("div");
        corpo.classList.add("card-body");

        // Título com o nome do produto
        const titulo = document.createElement("h3");
        titulo.classList.add("card-title");
        titulo.textContent = produto.nome;

        // Monta as caixinhas, uma dentro da outra, e coloca na página
        corpo.append(titulo);
        card.append(corpo);
        coluna.append(card);
        listaCards.append(coluna);
    }
}

// Mostra os produtos assim que a página abre
mostrarProdutos();
