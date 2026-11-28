const acessibility_button = document.getElementById('btn-acessibility');
const acessibility_options = document.getElementById('acessibility-options')

acessibility_button.addEventListener('click', () => {
    acessibility_options.classList.toggle('hidden');
});