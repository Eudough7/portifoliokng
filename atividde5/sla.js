function Maior() {
    let n1, n2 ;

    n1 = number (prompt("digite o primeiro numero:"))
    n2 = number (prompt("digite o segundo numero:"))
    if (n1 > n2){
        alert(n1 +"e maior que " + n2);

    }
    if (n2 > n1){
        alert(n1 + "é menor que "+ n2);
    }
    if (n1 == n2){
        alert("os dois são iguais");
    }
}