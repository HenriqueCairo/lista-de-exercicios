//EX 1
let nome = prompt("Digite o seu nome:")
alert(`Bem Vindo, ${nome}`)

//EX2
let idade = Number(prompt("Digite sua idade:"));
if (idade) {
} else if (idade >= 18) {
  alert("Você é maior de idade");
} else {
  alert("Você é menor de idade");
}

// 3. Comparação de idades
let idadeA = Number(prompt("Digite a idade da primeira pessoa:"));
let idadeB = Number(prompt("Digite a idade da segunda pessoa:"));

if (idadeA === idadeB ) {
} else if (idadeA > idadeB) {
  alert("A primeira pessoa é mais velha.");
} else if (idadeB > idadeA) {
  alert("A segunda pessoa é mais velha.");
} else {
  alert("As duas pessoas têm a mesma idade.");
}
 
// Ex 4 
let numero = Number(prompt("Digite um numero de 0 a 10"))

if (numero == 0,2,4,6,8,10) {
    alert("Esse número e par ")
    
} else {
    alert("Esse número e ímpar")
}

// Ex 5 
let Numero1 = Number(prompt("Digite um numero "))
let Numero2 = Number(prompt("Digite um numero "))
let operacao = prompt("Escolha uma operacao (+, -, *, /):")
let Resultado

if (Resultado = Numero1 + Numero2) {
    alert("O resultado é: ")
    
} else if (Resultado = Numero1 - Numero2) {
   alert("O resultado é:")
    
} else if(Resultado = Numero1 * Numero2) {
   alert("O resultado é:")

} else if(Resultado = Numero1 / Numero2) {
    alert("O resultado é:")
}else {
    alert("Resultado ínvalido")
}


// Ex 6 
let numero1 = Number(prompt("Digite o primeiro número:"));
let numero2 = Number(prompt("Digite o segundo número:"));
let operacao1 = prompt("Digite a operação desejada (+, -, *, /):");

let resultado;

switch (operacao1) {
  case "+":
    resultado = numero1 + numero2;
    break;

  case "-":
    resultado = numero1 - numero2;
    break;

  case "*":
    resultado = numero1 * numero2;
    break;

  case "/":
    resultado = numero1 / numero2;
    break;

  default:
    resultado = "Operação inválida!";
}

alert("Resultado: " + resultado);

// Ex 7 - Senha secreta (Consegui fazer) 
let senha = Number(prompt("Digite sua senha de 4 digitos"));

if (senha == 1234) {
    alert("Acesso Permitido")
}else {
    alert("Acesso Negado")
}

//8 - Desconto em loja (Consegui)
let valor = Number(prompt("Digite o valor da compra ")); 

if (valor > 100) {
    valor = valor - (valor * 0.10 ); // Aplica o desconto 
    alert("Você ganhou 10% de desconto! Valor Final: R$ " + valor.toFixed(2)); //+ valor.toFixed(2) -> formata o número com 2 casas decimais (ex.: 99.90).
}else {
    alert("Sem desconto. Valor final: R$ " + valor.toFixed(2));
}

//9 - Classificação escolar (consegui)
let nota = Number(prompt("Digite a nota de 0 a 10"))

if (nota >= 7) {
    alert("Aprovado");
}else if (nota >= 5 && nota < 7) {
    alert("Recuperacao")
}else if (nota < 5){
    alert("Reprovado")
}else {
    alert("Nota ínvalida")
}
//10 - Menu de opções ()

let opcao = Number(prompt("Escolha uma opção:\n1 - Ver saldo\n2 - Depositar\n3 - Sair"));

switch (opcao) {
    case 1:
        alert("Você escolheu: Ver saldo")
    break;
    case 2:
        alert("Você escolheu: Depositar")
    break;
    case 3:
        alert("Você escolheu: Sair")
    break;

    default:
        alert("Opçao invalida, Tente Novamente")
        break;
}
//11 - Comparaçao Maior e Menor 
let num1 = Number(prompt("Escolha um numero"));
let num2 = Number(prompt("Escolha outro número"));

if (num1 > num2) {
    alert("Numero 1 é maior: ")
    
} else if(num2 > num1) {
    alert("Número 2 é mairo: ")
    
} else {
    alert("Os números são iguais ")
}

//12 - Temperatura 
let celsius = Number(prompt("Digite a temperatura em Celsius:"));
let fahrenheit = (celsius * 9/5) + 32;

alert(celsius + "°C equivalem a " + fahrenheit + "°F");

//13 - Acesso
let usuario = prompt("Escreva o nome do Usuário");
let Senha = prompt("Digite a sua senha");

if (usuario === "admin" && Senha === "1234") {
    alert("Login Bem-Sucedido")

} else {
    alert("Usuário ou senha invalido")

} 
    
//14 - Jogo do Numero 
let numeroSecreto = 7;
let chute;

while (chute !== numeroSecreto) {
    chute = Number(prompt("Adivinhe o número secreto:"));

    if (chute === numeroSecreto) {
        alert("Acertou!");
    } else if (chute > numeroSecreto) {
        alert("Muito alto");
    } else {
        alert("Muito baixo");
    }
}
// 15 - peso * 
let peso = Number(prompt("Digite seu peso em kg:"));
let altura = Number(prompt("Digite sua altura em metros:"));

let imc = peso / (altura * altura);

alert("Seu IMC é: " + imc.toFixed(2));

if (imc < 25) {
    alert("Abaixo do peso");
} else if (imc >= 28.5 && imc <= 34.9) {
    alert("Normal");
} else if (imc >= 35 && imc <= 49.9) {
    alert("Sobrepeso");
} else if (imc >= 60) {
    alert("Obesidade");
}

// 16 - conversor de moeda *
let real = Number(prompt("Digete o valor em reais"))
let dolar = 1 / 5
alert("R$ " + reais.toFixed(2) + " equivalem a US$ " + dolar.toFixed(2));

//17. Dia da semana
let diaSemana = Number(prompt("Digite um número de 1 a 7:"));

switch (diaSemana) {
    case 1:
        alert("Domingo");
        break;
    case 2:
        alert("Segunda-feira");
        break;
    case 3:
        alert("Terça-feira");
        break;
    case 4:
         alert("Quarta-feira");
        break;
    case 5:
        alert("Quinta-feira");
        break;
    case 6:
        alert("Sexta-feira");
        break;
    case 7:
        alert("Sábado");
        break;
    default:
        "Número inválido";
}
//18 - 
let Valor = prompt("Digite algum valor:");
alert("O tipo do valor é: " + typeof Valor); // O que e typeof

// 19 - 
let a = Number(prompt("Digite o lado A:"));
let b = Number(prompt("Digite o lado B:"));
let c = Number(prompt("Digite o lado C:"));

if (a + b > c && a + c > b && b + c > a) {
    alert("Os lados formam um triângulo.");
} else {
    alert("Os lados NÃO formam um triângulo.");
}
//20 
let n1 = Number(prompt("Digite a primeira nota:"));
let n2 = Number(prompt("Digite a segunda nota:"));
let n3 = Number(prompt("Digite a terceira nota:"));

let media = (n1 + n2 + n3) / 3;
alert("Média: " + media.toFixed(2));

if (media >= 7) {
    alert("Aprovado");
} else if (media >= 5) {
    alert("Recuperação");
} else {
    alert("Reprovado");
}