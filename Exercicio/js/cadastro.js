function cadastrar(){

    let nome = document.getElementById("nome").value
    let email = document.getElementById("email").value
    let senha = document.getElementById("senha").value
    let tipo = document.getElementById("tipo").value

    localStorage.setItem("nome", nome)
    localStorage.setItem("email", email)
    localStorage.setItem("senha", senha)
    localStorage.setItem("tipo", tipo)

    alert("Cadastro realizado!")

    window.location.href = "login.html"
}