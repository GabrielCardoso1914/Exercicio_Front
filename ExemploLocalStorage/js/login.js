const btnlogin = document.getElementById('btnlogin');

btnlogin.addEventListener('click', () =>{
    const nome = document.getElementById('nome').value;
    const idade2 = document.getElementById('idade').value;
    const login = localStorage.getItem('usuario');
    const id = localStorage.getItem('idade');
    if(login === nome.value && id === idade.value){
        alert('Login realizado com sucesso!');
        window.location.href = '../pages/dashboard.html';
    } else {
        alert('Nome ou idade incorretos.');
    }
});