const elements = document.querySelectorAll('.big-text');
const h1 = document.querySelectorAll('h1');
const big_prase = document.querySelectorAll('.big-prase');
const btn_letter = document.getElementById('letter-toggle');

btn_letter.addEventListener('click', () => {
    elements.forEach(element => {
        element.classList.toggle('text-2xl');
    });

    h1.forEach(element => {
        element.classList.toggle("text-10xl")
    });

    big_prase.forEach(element => {
        element.classList.toggle('text-6xl')
    });
});