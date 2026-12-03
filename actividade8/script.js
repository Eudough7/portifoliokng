function sorte (){
    let min = 1;
    let max = 100;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif + aleatorio);

}
let mostrar = document.getElementById('resultado');

if(num > 50){
    mostra.innerhtml =  `<p>Sorte: ${contasorte}</p><img scr="https://minecraft.fandom.com/pt/wiki/Sorte"`;
} else{
     mostra.innerhtml =  `<p>Sorte: ${contasorte}</p><img scr="https://minecraft.fandom.com/pt/wiki/M%C3%A1_sorte"`;
}