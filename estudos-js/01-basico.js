const nome = "Rag";
console.log(`Olá, ${nome}!`);


const preco = 1990; 

function formatCents(cents) {
    return `R$ ${(cents / 100).toFixed(2).replace(".",",")}`;
}

console.log(formatCents(preco));

function classify(cents){
    if (cents < 10000) {
        return "pequeno";
    } else if (cents < 100000) {
        return "médio";
    } else {
        return "grande";
    }
}
console.log(classify(preco));
console.log(classify(45000));
console.log(classify(75000));
console.log(classify(150000));


const valores = [1990, 4500, 15990];
let soma = 0;

for (let valor of valores)  {
    console.log(formatCents(valor));
    soma += valor;
}
    console.log(`Total: ${formatCents(soma)}`);
