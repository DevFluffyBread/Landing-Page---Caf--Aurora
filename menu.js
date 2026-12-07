const navegacao = document.querySelector('.navegacao');
const alternarMenu = navegacao.querySelector('.menu-alternar');
const telaCompacta = window.matchMedia('(max-width: 1024px)');

function definirMenu(aberto) {
    navegacao.classList.toggle('menu-aberto', aberto);
    alternarMenu.setAttribute('aria-expanded', String(aberto));
    alternarMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
}

function ajustarNavegacao() {
    definirMenu(false);
    alternarMenu.hidden = !telaCompacta.matches;
}

alternarMenu.addEventListener('click', () => {
    definirMenu(alternarMenu.getAttribute('aria-expanded') === 'false');
});

document.getElementById('menu-principal').addEventListener('click', (evento) => {
    if (telaCompacta.matches && evento.target.closest('a')) {
        definirMenu(false);
        alternarMenu.focus({ preventScroll: true });
    }
});

navegacao.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && navegacao.classList.contains('menu-aberto')) {
        definirMenu(false);
        alternarMenu.focus();
    }
});

telaCompacta.addEventListener('change', ajustarNavegacao);
ajustarNavegacao();
navegacao.classList.add('menu-pronto');
