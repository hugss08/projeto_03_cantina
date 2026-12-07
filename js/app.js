// =====================================================
// Cantina Sabores do Campus — catálogo dinâmico
// As funções calcularPrecoFinal() e formatarMoeda()
// estão no arquivo js/calculo.js (carregado antes deste).
// =====================================================


// ---------- 1. Dados ----------

// Produtos iniciais da ficha (IDs 1 a 4)
let produtos = [
    { id: 1, nome: "Suco de caju", categoria: "Bebidas", sabor: "Caju", preco: 8, desconto: 0 },
    { id: 2, nome: "Suco de uva", categoria: "Bebidas", sabor: "Uva", preco: 10, desconto: 20 },
    { id: 3, nome: "Sanduíche natural", categoria: "Lanches", sabor: "Frango", preco: 12, desconto: 25 },
    { id: 4, nome: "Salada de frutas", categoria: "Sobremesas", sabor: "Frutas variadas", preco: 9, desconto: 0 }
];

// Próximo ID a ser usado no cadastro (nunca diminui, então IDs excluídos não voltam)
let proximoId = 5;

// ID do produto que está sendo editado (null = modo de cadastro)
let idEmEdicao = null;

// ID do produto que o usuário pediu para excluir (aguardando a confirmação no modal)
let idParaExcluir = null;


// ---------- 2. Elementos da página ----------

// Formulário e campos
const form = document.querySelector("#form-produto");
const campoNome = document.querySelector("#campo-nome");
const campoCategoria = document.querySelector("#campo-categoria");
const campoSabor = document.querySelector("#campo-sabor");
const campoPreco = document.querySelector("#campo-preco");
const campoDesconto = document.querySelector("#campo-desconto");

// Mensagens de erro de cada campo
const erroNome = document.querySelector("#erro-nome");
const erroCategoria = document.querySelector("#erro-categoria");
const erroSabor = document.querySelector("#erro-sabor");
const erroPreco = document.querySelector("#erro-preco");
const erroDesconto = document.querySelector("#erro-desconto");

// Botões e partes do formulário
const botaoSalvar = document.querySelector("#btn-submit-produto");
const botaoCancelarEdicao = document.querySelector("#btn-cancelar-edicao");
const tituloFormulario = document.querySelector("#titulo-formulario");
const indicadorEdicao = document.querySelector("#indicador-modo-edicao");
const botaoAlternarFormulario = document.querySelector("#btn-alternar-formulario");
const areaFormulario = document.querySelector("#area-formulario-produto");

// Mensagem geral (alert do Bootstrap)
const alertaFeedback = document.querySelector("#alerta-feedback");

// Contadores
const contadorTotal = document.querySelector("#contador-total");
const contadorExibidos = document.querySelector("#contador-exibidos");
const contadorBebidas = document.querySelector("#contador-bebidas");

// Busca, filtro e catálogo
const campoBusca = document.querySelector("#campo-busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const mensagemVazia = document.querySelector("#mensagem-vazia");
const mensagemCatalogoVazio = document.querySelector("#mensagem-catalogo-vazio");
const listaCards = document.querySelector("#lista-cards-produtos");

// Modal de exclusão
const elementoModal = document.querySelector("#modal-confirmar-exclusao");
const nomeProdutoExclusao = document.querySelector("#nome-produto-exclusao");
const botaoConfirmarExclusao = document.querySelector("#btn-confirmar-exclusao");
const modalExclusao = new bootstrap.Modal(elementoModal);


// ---------- 3. Mensagem geral (alert) ----------

// tipo: "success", "danger" ou "warning" (cores do alert do Bootstrap)
function mostrarMensagem(texto, tipo) {
    alertaFeedback.textContent = texto;
    alertaFeedback.classList.remove("d-none", "alert-success", "alert-danger", "alert-warning");
    alertaFeedback.classList.add("alert-" + tipo);
}

function esconderMensagem() {
    alertaFeedback.textContent = "";
    alertaFeedback.classList.add("d-none");
}


// ---------- 4. Validação ----------

// Mostra (ou limpa) o erro de um campo e destaca o campo inválido
function marcarCampo(campo, elementoErro, mensagem) {
    elementoErro.textContent = mensagem;
    if (mensagem == "") {
        campo.classList.remove("is-invalid");
    } else {
        campo.classList.add("is-invalid");
    }
}

// Valida todos os campos. Devolve true só se todos estiverem certos.
function validar() {
    const nome = campoNome.value.trim();
    const categoria = campoCategoria.value;
    const sabor = campoSabor.value.trim();
    const precoTexto = campoPreco.value.trim();
    const descontoTexto = campoDesconto.value.trim();

    // Nome: pelo menos 2 caracteres
    let mensagemNome = "";
    if (nome.length < 2) {
        mensagemNome = "Informe o nome com pelo menos 2 caracteres.";
    }

    // Categoria: uma das três da ficha
    let mensagemCategoria = "";
    if (categoria != "Bebidas" && categoria != "Lanches" && categoria != "Sobremesas") {
        mensagemCategoria = "Escolha uma categoria.";
    }

    // Sabor ou recheio: pelo menos 2 caracteres
    let mensagemSabor = "";
    if (sabor.length < 2) {
        mensagemSabor = "Informe o sabor ou recheio com pelo menos 2 caracteres.";
    }

    // Preço: o campo vazio é tratado ANTES do Number() (vazio não vira zero)
    let mensagemPreco = "";
    if (precoTexto == "") {
        mensagemPreco = "Informe o preço.";
    } else {
        const preco = Number(precoTexto);
        if (!Number.isFinite(preco) || preco < 0) {
            mensagemPreco = "O preço deve ser um número maior ou igual a zero.";
        }
    }

    // Desconto: de 0 a 100, incluindo os limites
    let mensagemDesconto = "";
    if (descontoTexto == "") {
        mensagemDesconto = "Informe o desconto.";
    } else {
        const desconto = Number(descontoTexto);
        if (!Number.isFinite(desconto) || desconto < 0 || desconto > 100) {
            mensagemDesconto = "O desconto deve ser um número de 0 a 100.";
        }
    }

    marcarCampo(campoNome, erroNome, mensagemNome);
    marcarCampo(campoCategoria, erroCategoria, mensagemCategoria);
    marcarCampo(campoSabor, erroSabor, mensagemSabor);
    marcarCampo(campoPreco, erroPreco, mensagemPreco);
    marcarCampo(campoDesconto, erroDesconto, mensagemDesconto);

    return mensagemNome == "" && mensagemCategoria == "" && mensagemSabor == ""
        && mensagemPreco == "" && mensagemDesconto == "";
}

// Apaga todas as mensagens de erro e os destaques
function limparErros() {
    marcarCampo(campoNome, erroNome, "");
    marcarCampo(campoCategoria, erroCategoria, "");
    marcarCampo(campoSabor, erroSabor, "");
    marcarCampo(campoPreco, erroPreco, "");
    marcarCampo(campoDesconto, erroDesconto, "");
}


// ---------- 5. Busca, filtro e contadores ----------

// Devolve só os produtos que atendem à busca E à categoria.
// Usa filter(), então o array original não é alterado.
function filtrarProdutos() {
    const termo = campoBusca.value.trim().toLowerCase();
    const categoria = filtroCategoria.value;

    return produtos.filter(function (produto) {
        const nomeCombina = produto.nome.toLowerCase().includes(termo);
        const categoriaCombina = categoria == "" || produto.categoria == categoria;
        return nomeCombina && categoriaCombina;
    });
}

// Total e bebidas olham o array completo; "exibida" acompanha a busca e o filtro
function atualizarContadores(quantidadeExibida) {
    const bebidas = produtos.filter(function (produto) {
        return produto.categoria == "Bebidas";
    });

    contadorTotal.textContent = "Total cadastrado: " + produtos.length;
    contadorExibidos.textContent = "Quantidade exibida: " + quantidadeExibida;
    contadorBebidas.textContent = "Bebidas no cardápio: " + bebidas.length;
}


// ---------- 6. Cards ----------

// Cria um parágrafo com a classe "card-text" e o texto informado
function criarParagrafo(texto) {
    const paragrafo = document.createElement("p");
    paragrafo.classList.add("card-text", "mb-1");
    paragrafo.textContent = texto;
    return paragrafo;
}

// Mostra os produtos (respeitando a busca e o filtro) como cards do Bootstrap
function mostrarProdutos() {
    // Limpa a área antes de montar, para não duplicar os cards
    listaCards.innerHTML = "";

    const produtosExibidos = filtrarProdutos();

    for (const produto of produtosExibidos) {
        // Coluna do grid (1 card por linha no celular, mais colunas no computador)
        const coluna = document.createElement("div");
        coluna.classList.add("col");

        // Card do Bootstrap
        const card = document.createElement("div");
        card.classList.add("card", "h-100");

        // Corpo do card
        const corpo = document.createElement("div");
        corpo.classList.add("card-body");

        // Título com o nome do produto
        const titulo = document.createElement("h3");
        titulo.classList.add("card-title", "h5");
        titulo.textContent = produto.nome;

        // Dados do produto
        const categoria = criarParagrafo("Categoria: " + produto.categoria);
        const sabor = criarParagrafo("Sabor ou recheio: " + produto.sabor);
        const precoOriginal = criarParagrafo("Preço: " + formatarMoeda(produto.preco));
        const desconto = criarParagrafo("Desconto: " + produto.desconto + "%");
        const precoFinal = criarParagrafo("Preço final: "
            + formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto)));
        precoFinal.classList.add("preco-final");

        // Botões Editar e Excluir
        const botoes = document.createElement("div");
        botoes.classList.add("d-flex", "gap-2", "mt-3");

        const botaoEditar = document.createElement("button");
        botaoEditar.type = "button";
        botaoEditar.classList.add("btn", "btn-outline-primary", "btn-sm");
        botaoEditar.textContent = "Editar";
        botaoEditar.addEventListener("click", function () {
            iniciarEdicao(produto.id);
        });

        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.classList.add("btn", "btn-outline-danger", "btn-sm");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.addEventListener("click", function () {
            pedirExclusao(produto.id);
        });

        // Monta as caixinhas, uma dentro da outra, e coloca na página
        botoes.append(botaoEditar, botaoExcluir);
        corpo.append(titulo, categoria, sabor, precoOriginal, desconto, precoFinal, botoes);
        card.append(corpo);
        coluna.append(card);
        listaCards.append(coluna);
    }

    // Catálogo vazio: nenhum produto cadastrado
    if (produtos.length == 0) {
        mensagemCatalogoVazio.classList.remove("d-none");
    } else {
        mensagemCatalogoVazio.classList.add("d-none");
    }

    // Há produtos, mas nenhum atende à busca e ao filtro
    if (produtos.length > 0 && produtosExibidos.length == 0) {
        mensagemVazia.classList.remove("d-none");
    } else {
        mensagemVazia.classList.add("d-none");
    }

    atualizarContadores(produtosExibidos.length);
}


// ---------- 7. Cadastro e edição ----------

// Volta o formulário para o modo de cadastro
function sairModoEdicao() {
    idEmEdicao = null;
    form.reset();
    limparErros();
    tituloFormulario.textContent = "Cadastrar novo item";
    botaoSalvar.textContent = "Cadastrar produto";
    botaoCancelarEdicao.classList.add("d-none");
    indicadorEdicao.classList.add("d-none");
    areaFormulario.classList.remove("border-warning", "border-2");
}

// Preenche o formulário com o produto escolhido e entra no modo de edição
function iniciarEdicao(id) {
    for (const produto of produtos) {
        if (produto.id == id) {
            idEmEdicao = id;

            campoNome.value = produto.nome;
            campoCategoria.value = produto.categoria;
            campoSabor.value = produto.sabor;
            campoPreco.value = produto.preco;
            campoDesconto.value = produto.desconto;

            limparErros();
            esconderMensagem();
            tituloFormulario.textContent = "Editar item (ID " + id + ")";
            botaoSalvar.textContent = "Salvar alterações";
            botaoCancelarEdicao.classList.remove("d-none");
            indicadorEdicao.classList.remove("d-none");
            areaFormulario.classList.add("border-warning", "border-2");

            // Se o formulário estiver oculto, mostra de novo
            mostrarFormulario();
            campoNome.focus();
        }
    }
}

form.addEventListener("submit", function (event) {
    // Impede o recarregamento da página
    event.preventDefault();

    // Valida tudo antes de decidir. Se houver erro, os valores digitados ficam no formulário.
    if (!validar()) {
        mostrarMensagem("Verifique os campos destacados.", "danger");
        return;
    }

    const nome = campoNome.value.trim();
    const categoria = campoCategoria.value;
    const sabor = campoSabor.value.trim();
    const preco = Number(campoPreco.value.trim());
    const desconto = Number(campoDesconto.value.trim());

    if (idEmEdicao == null) {
        // Cadastro: novo objeto com o próximo ID
        const produto = {
            id: proximoId,
            nome: nome,
            categoria: categoria,
            sabor: sabor,
            preco: preco,
            desconto: desconto
        };
        produtos.push(produto);
        proximoId = proximoId + 1;

        form.reset();
        limparErros();
        mostrarProdutos();
        mostrarMensagem(nome + " cadastrado com sucesso! (ID " + produto.id + ")", "success");
        campoNome.focus();
    } else {
        // Edição: altera só o produto do ID escolhido (o ID não muda)
        for (const produto of produtos) {
            if (produto.id == idEmEdicao) {
                produto.nome = nome;
                produto.categoria = categoria;
                produto.sabor = sabor;
                produto.preco = preco;
                produto.desconto = desconto;
            }
        }

        sairModoEdicao();
        mostrarProdutos();
        mostrarMensagem(nome + " atualizado com sucesso!", "success");
        campoNome.focus();
    }
});

botaoCancelarEdicao.addEventListener("click", function () {
    sairModoEdicao();
    esconderMensagem();
    campoNome.focus();
});


// ---------- 8. Exclusão com o modal ----------

// Abre o modal com o nome do produto e guarda o ID
function pedirExclusao(id) {
    for (const produto of produtos) {
        if (produto.id == id) {
            idParaExcluir = id;
            nomeProdutoExclusao.textContent = produto.nome + " (ID " + id + ")";
            modalExclusao.show();
        }
    }
}

botaoConfirmarExclusao.addEventListener("click", function () {
    let nomeExcluido = "";
    for (const produto of produtos) {
        if (produto.id == idParaExcluir) {
            nomeExcluido = produto.nome;
        }
    }

    // filter() cria um array novo sem o produto daquele ID
    produtos = produtos.filter(function (produto) {
        return produto.id != idParaExcluir;
    });

    // Se o produto excluído estava em edição, sai do modo de edição
    if (idEmEdicao == idParaExcluir) {
        sairModoEdicao();
    }

    idParaExcluir = null;
    modalExclusao.hide();
    mostrarProdutos();
    mostrarMensagem(nomeExcluido + " excluído do cardápio.", "warning");
});

// Fechar ou cancelar o modal não muda nada: só esquece o ID guardado
elementoModal.addEventListener("hidden.bs.modal", function () {
    idParaExcluir = null;
});


// ---------- 9. Mostrar e ocultar o formulário ----------

function mostrarFormulario() {
    areaFormulario.classList.remove("d-none");
    botaoAlternarFormulario.textContent = "Ocultar formulário";
    botaoAlternarFormulario.setAttribute("aria-expanded", "true");
}

function ocultarFormulario() {
    areaFormulario.classList.add("d-none");
    botaoAlternarFormulario.textContent = "Mostrar formulário";
    botaoAlternarFormulario.setAttribute("aria-expanded", "false");
}

// Ocultar não apaga o que foi digitado: só esconde a área com classList
botaoAlternarFormulario.addEventListener("click", function () {
    if (areaFormulario.classList.contains("d-none")) {
        mostrarFormulario();
    } else {
        ocultarFormulario();
    }
});


// ---------- 10. Busca e filtro ----------

// Busca: atualiza durante a digitação
campoBusca.addEventListener("input", function () {
    mostrarProdutos();
});

// Filtro: atualiza quando a categoria muda
filtroCategoria.addEventListener("change", function () {
    mostrarProdutos();
});


// ---------- 11. Início ----------

// Mostra os produtos assim que a página abre
mostrarProdutos();
