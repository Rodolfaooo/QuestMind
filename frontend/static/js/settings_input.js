const btn_settings_input = document.getElementById('btn-settings-input');
const bg_settings_input = document.getElementById('bg-settings-input');
const settings_input = document.getElementById('settings-input');

btn_settings_input.addEventListener('click', () => {
    bg_settings_input.classList.toggle('hidden');
    settings_input.classList.toggle('hidden');
});

bg_settings_input.addEventListener('click', (event) => {
    if (event.target !== bg_settings_input) return;

    bg_settings_input.classList.toggle('hidden');
    settings_input.classList.toggle('hidden');
});

const slider = document.getElementById('slider');
const ptg_objetiva = document.getElementById('ptg-objetiva');
const ptg_subjetiva = document.getElementById('ptg-subjetiva');

function sincronizarSlider () {
    ptg_objetiva.textContent = slider.value;
    ptg_subjetiva.textContent = 100 - slider.value;
}

slider.addEventListener('input', sincronizarSlider);
sincronizarSlider();