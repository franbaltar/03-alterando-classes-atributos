// mexendo com classes nos elementos HTML usando classList

const quadrado = document.querySelector('.quadrado');


quadrado.classList.remove('azul');

quadrado.classList.add('preto');

quadrado.classList.toggle('preto');
quadrado.classList.toggle('preto');

const hasBlue = quadrado.classList.contains('azul');
const hasBlack = quadrado.classList.contains('preto');

if (hasBlue) {
    console.log('O quadrado tem a classe azul');
} else {
    console.log('O quadrado não tem a classe azul');
}


// mexendo com atributos dos elementos do HTML

// setAttuibute -> adiciona ou altera um atributo
// getAttribute -> pega o valor de um atributo
// removeAttribute -> remove um atributo

const inputCor = document.getElementById('cor');

inputCor.setAttribute('placeholder', 'Digite uma cor');

const valorPlaceholder = inputCor.getAttribute('placeholder');


inputCor.removeAttribute('placeholder');