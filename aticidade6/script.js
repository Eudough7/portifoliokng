function site(){
    let nome;
    nome = prompt("qual o seu nome");
    mostrar = document.getElementById('mostrar');

    mostrar.innerHTML = `<p>Olá, <mark>${nome}</mark> seja bem vindo`;
}