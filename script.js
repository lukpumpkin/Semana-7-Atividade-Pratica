
let nome = prompt("Qual é o seu nome?");

let rendaInput = prompt("Qual é a sua renda mensal? (R$)");
while (isNaN(Number(rendaInput)) || rendaInput === null || rendaInput.trim() === "") {
  alert("Valor inválido! Digite apenas números.");
  rendaInput = prompt("Qual é a sua renda mensal? (R$)");
}
let renda = Number(rendaInput);

let qtdInput = prompt("Quantas despesas você vai informar? (mínimo 1, máximo 5)");
while (isNaN(Number(qtdInput)) || qtdInput === null || qtdInput.trim() === "") {
  alert("Valor inválido! Digite apenas números.");
  qtdInput = prompt("Quantas despesas você vai informar? (mínimo 1, máximo 5)");
}

let quantidade = Number(qtdInput);
if (quantidade < 1) quantidade = 1;
if (quantidade > 5) quantidade = 5;

let totalDespesas = 0;

for (let i = 1; i <= quantidade; i++) {
  let despesaInput = prompt(`Despesa ${i}: qual o valor? (R$)`);
  while (isNaN(Number(despesaInput)) || despesaInput === null || despesaInput.trim() === "") {
    alert("Valor inválido! Digite apenas números.");
    despesaInput = prompt(`Despesa ${i}: qual o valor? (R$)`);
  }
  totalDespesas += Number(despesaInput);
}

let sobra = renda - totalDespesas;
let mensagem;

if (totalDespesas > renda) {
  mensagem = "Atenção: você gastou mais do que ganhou.";
} else {
  if (sobra >= renda * 0.30) {
    mensagem = "Ótimo: boa margem de sobra.";
  } else {
    mensagem = "Ok: dá para melhorar a sobra.";
  }
}

let resultado = `

Nome:              ${nome}
Renda:             R$ ${renda.toFixed(2)}
Total de despesas: R$ ${totalDespesas.toFixed(2)}
Sobra:             R$ ${sobra.toFixed(2)}

${mensagem}
`;

alert(resultado);
console.log(resultado);

