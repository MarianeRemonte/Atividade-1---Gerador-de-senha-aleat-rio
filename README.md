# Projeto - Gerador de senhas aleatórias

projeto criado como parte avaliativa da disciplina de Programação Web II, lecionada pelo professor Symon


## Índicie

* [Descrição](#descrição)
* [Tecnologias](#tecnologias)
* [Referências](#referências)
* [Autor](#autora)

### descrição

O projeto consiste na construção de um gerador de senhas seguras e aleatórias, desenvolvido a partir de palestras e discussões em sala a respeito de Conexão Segura.


### Resultado do projeto

#### Formulário

Foram usados os seguintes elementos:

* Div - Cria container com elementos dentro de si.
* Class - Atribui nome para o elemento HTML, possibilitando sua estilização no CSS.
* Form - define o formulário e os atributos que definem a maneira como esse formulário se comporta
* Label - Dá nome para a área de escrita, seja e-mail ou senha.
* Input -  Permite que o usuário escreva na página.
* Button -  Cria um botão clicável.

Veja agora imagens dos elementos citados anteriormente:

![Imagem ilustrativa dos elementos sendo utilizados no código](img/html.PNG)


Além dos elementos do HTML5, também foram usados as propriedades do CSS3. Segue aqui as utilizadas no projeto:

##### Cor

* Background-color - Altera a cor do fundo do projeto.

```
body{
    background-color: palevioletred;
}
```

```



##### Outros

Todos os itens abaixo foram usados na aba do container.

* Display - Define comportamento dos elementos. Usado no Body e Container.
* Justify-content - usada para alinhar os elementos ao longo do eixo principal em horizontal.
* Padding - Distancia elementos de determinado ponto a depender da direção.
* Border-Radius - Arredonda a borda.
* Border - Muda cor da borda.
* Position - Altera posição dos elementos.

```
display: flex;
 div{
    justify-content: center;
    display: flex;
    background-color: rgb(150, 73, 86);
    border-radius: 50px;
    border: palevioletred;
    padding-top: 10px;
    padding-bottom: 10px;
    position: relative;
    top: 240px;
}



### Estilização

O projeto foi estilizado, utilizando CSS3. Foi criado um arquivo main.css. Nesse arquivo constam configurações de estlo apresentadas a seguir:

* Estilo de cores - A cor de fundo no projeto foi definida como segue:

```
input{
    background-color: crimson;
```

### JavaScript

Para que a randonização do gerador funcionasse, fora utilizado o JavaScript. A seguir, como a linguagem foi aplicada:

```
function getSecurePassword(passwordlenght = 16) {

    var chars = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%¨&*()_[]><?:";

    var password = "";

    var array = new Uint8Array(passwordlenght);

    window.crypto.getRandomValues(array);

    for (var i = 0 ; i < passwordlenght; i++) {
        password += chars[array[i] % chars.length];
    }

document.getElementById('password').value = password;

}

document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("button"); 
    button.addEventListener("click", (event) => { event.preventDefault(); // impede envio do formulário 
        getSecurePassword(); // gera senha ao clicar 
        }); 
});
```



## Tecnologias

* HTML5
* CSS3
* JavaScript
* README
* Git
* Github

## Referências

[Alura](https://www.alura.com.br/artigos/escrever-bom-readme) - Como escrever um README incrível no seu Github <br>
[w3school](https://www.w3schools.com/cssref/css3_pr_justify-content.php) - Explica como usar propriedade Justify-content e align-itens. Também possui explicações sobre outras propriedades CSS e HTML. <br>
[developer.mozilla CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS/box-shadow) - Explica as demais propriedades CSS <br>
[developer.mozilla HTML5](https://developer.mozilla.org/pt-BR/docs/Web/HTML/Attributes) - Explica as demais propriedades HTML <br>


# Autora

O projeto foi desenvolvido por:

* Mariane Lima Remonte Viana.
