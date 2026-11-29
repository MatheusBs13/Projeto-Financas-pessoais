const transactions = [
  { category: "Mercado", amountCents: 10000 },
  { category: "Transporte", amountCents: 4500 },
  { category: "Mercado", amountCents: 5990 },
];


const Cents = transactions.map(transaction => transaction.amountCents);
console.log(Cents);

const filtro  = transactions.filter(transaction => transaction.category === "Mercado");
console.log(filtro);

const total = transactions.reduce((acc, transaction) => acc + transaction.amountCents, 0);
console.log(total);


function totalByCategory(transactions) {
    let totalAmount = {};
    
    for (const transaction of transactions) {
        if (totalAmount[transaction.category] == undefined) {
            totalAmount[transaction.category] = 0;
        }
        totalAmount[transaction.category] += transaction.amountCents;
    }
  return totalAmount;
    }

console.log(totalByCategory(transactions));  