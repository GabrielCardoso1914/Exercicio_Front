function login(){

    let emailDigitado = document.getElementById("email").value
    let senhaDigitada = document.getElementById("senha").value

    let emailStorage = localStorage.getItem("email")
    let senhaStorage = localStorage.getItem("senha")

    if(emailDigitado === emailStorage && senhaDigitada === senhaStorage){

        window.location.href = "dashboard.html"

    }else{
        alert("as senhas não correspondem.")
    }

}