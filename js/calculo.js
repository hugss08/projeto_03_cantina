// calculo do preco final

function calcularPrecoFinal(preco, percentual){
    const precoFinal = preco - preco * (percentual / 100);
    return precoFinal
}