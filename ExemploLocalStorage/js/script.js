const btn = document.getElementById('btn');
const final = document.getElementById('final');

btn.addEventListener('click', () =>{
    const texto = document.getElementById('texto').value;
    const idade = document.getElementById('idade').value;

    localStorage.setItem('usuario', texto.value);
    localStorage.setItem('idade', idade.value);
});
alert('Salvo com Sucesso!');
texto.value = '';
idade.value = '';

