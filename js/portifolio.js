// Efeito de digitação no título principal
document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('.hero-section h2');
    const text = "Olá! Eu sou um Desenvolvedor Junior";
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            title.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 100);
        }
    }

    title.textContent = ''; // Limpa o texto antes de começar
    typeEffect();
});

// Validação simples do formulário de contato
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.querySelector('#name');
    const email = document.querySelector('#email');
    const message = document.querySelector('#message');
    let valid = true;

    if (name.value.trim() === '') {
        alert('Por favor, preencha o seu nome.');
        valid = false;
    }

    if (email.value.trim() === '' || !email.value.includes('@')) {
        alert('Por favor, insira um e-mail válido.');
        valid = false;
    }

    if (message.value.trim() === '') {
        alert('Por favor, escreva sua mensagem.');
        valid = false;
    }

    if (valid) {
        alert('Mensagem enviada com sucesso!');
        // Aqui você pode adicionar lógica para enviar dados ao servidor
    }
});
