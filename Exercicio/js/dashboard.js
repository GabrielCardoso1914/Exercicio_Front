function carregarDados(){

    let nome = localStorage.getItem("nome")
    let tipo = localStorage.getItem("tipo")

    document.getElementById("mensagem").innerHTML =
    `Seja bem vindo(a), ${nome}`

    document.getElementById("papel").innerHTML =
    `Perfil: ${tipo}`

}

function logout(){
    window.location.href = "login.html"
}