// calculo do preco final

function calcularPrecoFinal(preco, percentual){
    const precoFinal = preco - preco * (percentual / 100);
    return precoFinal
}
// Máquina que formata números como dinheiro em reais

const moedaBRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL"})

// Recebe um número e devolve no formato R$ 0,00

function formatarMoeda(valor){
    return moedaBRL.format(valor)
}