
function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
/*
async function buscarNome() {
  await esperar(1000);
  return "Bia";
}

async function main() {
  console.log("buscando...");
  const nome = await buscarNome();
  console.log(`Achei: ${nome}`);
}

main();
*/

async function buscarTransacao(){
await esperar(2000);
return [
  { category: "Mercado", amountCents: 10000 },
  { category: "Transporte", amountCents: 4500 },
    ];
}

async function transacao() {
    console.log("buscando transações...");
    const transacoes = await buscarTransacao();
    console.log(` Recebi ${transacoes.length} transações `);
}

transacao();