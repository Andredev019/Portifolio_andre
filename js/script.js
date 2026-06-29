const form = document.getElementById("formContato");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const nome =
        document.getElementById("nome").value;

    const email =
        document.getElementById("email").value;

    const mensagem =
        document.getElementById("mensagem").value;

    if(
        nome === "" ||
        email === "" ||
        mensagem === ""
    ){
        alert("Preencha todos os campos.");
        return;
    }

    const emailValido =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailValido.test(email)){
        alert("Email inválido.");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    form.reset();
});

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        temaBtn.textContent = "☀️ Tema Claro";
    }else{
        temaBtn.textContent = "🌙 Tema Escuro";
    }

});