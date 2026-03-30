
const prompt = require("prompt-sync")()

const notas = [];

notas.push(10);
notas.push(11);
notas.push(12);
notas.push(15);

let soma = 0;
for (let i = 0; i < notas.length; i++) {
  soma += notas[i];
}
console.log(soma / notas.length);

soma = 0;
for (let nota of notas) {
  soma += notas[nota];
}
console.log(soma / notas.length);

let frutas = ["Maçã", "Banana", "Abacaxi"];
let idades = [19, 50, 14, 25];
let presenca = [true, false, false, true];
let pessoas = [
  { nome: "Eduardo", idade: 20 },
  { nome: "Felipe", idade: 20 },
  { nome: "Ivne", idade: 20 },
  { nome: "Pietro", idade: 20 },
];

frutas.push("Ameixa"); // Adicionar elemento na última posição do vetor
frutas.pop(); // Remove elemento na útima posição do vetor
frutas.shift(); // Remove primeiro elemento do vetor
frutas.unshift(); // Adiciona elemento no primeiro índice do vetor

for (let chave in pessoas) {
  console.log(
    `A pessoa ${pessoas[chave].nome} tem ${pessoas[chave].idade} anos`
  );
  if (chave == 2) {
    console.log();
    console.log(`Em destaque ${pessoas[chave].nome}`);
    console.log();
  }
}

/////////////////////////////////////////////////////////////////////////////////////////////

console.log();
// 1) Crie um programa que dado um número imprima a sua tabuada.

let numero = Number(prompt("Digite um número: "))

switch(true){
    case isNaN(numero):
        console.log("Seja melhor...")
        break
    default:
        for(let i = 1; i < 11; i++){
            console.log(`${numero} * ${i} = ${numero * i}`)
        }
        break
}


console.log();
// 2) Crie um programa que seja capaz de percorrer uma lista de
//  números e imprima cada número Par encontrado.

const numeros = {
    numeros: [],
    adicionar: function(numero){
        switch(true){
            case isNaN(numero):
                console.log("Melhore...")
                break
            default:
                this.numeros.push(numero)
                break
        }
    },
    pares: function(){
        console.log("Os números pares são: ")
        for(let i = 0; i < this.numeros.length; i++){
            if(this.numeros[i] % 2 == 0){
                console.log(numeros[i])
            }
        }
    },
    inpares: function(){
        console.log("Os números ímpares são: ")
        for(let i = 0; i < this.numeros.length; i++){
            if(this.numeros[i] % 2 != 0){
                console.log(numeros[i])
            }
        }
    }
}

let continuar = true
while(continuar){
    let numeroAleatorio = Number(prompt("Digite um número: ")); numeros.adicionar(numeroAleatorio)
    let resposta = prompt("Deseja continuar ('s' para sim ou 'n' para não)?"); console.log()
    if(resposta == "n"){
        continuar = false
        console.log(); numeros.pares()
        console.log(); numeros.inpares()
    } else if(resposta == "s"){
    } else {
        console.log("Vamos continuar a brincadeira então")
    }
}


console.log();
// 3) Faça um programa que dado uma lista de nomes imprima os
//  nomes que começem com a letra "V".

const listaNomes = ["Abigail", "Vitor", "Fernando", "Rafael", "Valentina"]

for(var nome of listaNomes){
    if(nome.startsWith("V")){
        console.log(listaNomes[nome])
    }
}


console.log();
// 4) Faça um programa que preencha uma lista com todos os números
//  pares contidos no intervalo de 10 a 50;

const pares = []
for(let i = 10; i < 51; i++){
    if(i % 2 == 0){
        pares.push(i)
    }
}; console.log("Os números pares entre 10 e 50 são: ")
for(let i = 0; i < pares.length; i++){
    console.log(pares[i])
}


console.log();
// 5) Dado uma lista com as médias tiradas pelos alunos. Imprima
// todas as médias que ficaram de recuperação (média < 5).
//    Ex de lista = [2, 7, 3, 8, 10, 4]

const lista = [2, 7, 3, 8, 10, 4]

let soma1 = 0
for(let i of lista){
    soma1 += i
}
console.log(`A média da lista será = ${soma / lista.length}`)


console.log();
// 6) Dado uma lista com as notas tiradas pelos alunos.
// imprima a maior nota.
//    Ex de lista de notas = [2, 7, 3, 8, 10, 4]

const listaDeNotas = [2, 7, 3, 8, 10, 4]

let maior = 0
for(let numero of listaDeNotas){
    if(numero > maior){
        maior = numero
    }
}
console.log(`A maior nota da lista é ${maior}`)


console.log();
