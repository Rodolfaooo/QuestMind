const input = document.getElementById('question');
const content = document.getElementById('content');
const send = document.getElementById('send');
let load;

send.addEventListener('click', async () => {
    const text = input.value.trim();

    if (load == true) return 1;
    if (text == '') return 2;

     load = true;

    const frase_input = document.createElement('p');
    frase_input.textContent = text;
    input.value = '';
    frase_input.classList.add('content-user');
    content.appendChild(frase_input);

    // Pega o token CSRF gerado pelo Django no HTML
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]').value;

    try {
        const resposta = await fetch('/api/perguntar', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken
            },
            body: JSON.stringify({ prompt: text })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            saida.textContent = dados.erro || 'Erro ao processar.';
            return;
        }
    } finally {
        load = false;
    }
});