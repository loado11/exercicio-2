function sortear(){

let n1 = (Math.random()*10).toFixed(1);
let n2 = (Math.random()*10).toFixed(1);
let n3 = (Math.random()*10).toFixed(1);
let n4 = (Math.random()*10).toFixed(1);

let media = (Number(n1)+Number(n2)+Number(n3)+Number(n4))/4;

document.getElementById("res").innerHTML =
"Notas: " + n1 + ", " + n2 + ", " + n3 + ", " + n4 +
"<br>Média: " + media.toFixed(2);

}