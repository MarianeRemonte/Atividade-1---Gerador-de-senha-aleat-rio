function getSecurePassword(passwordlenght = 16) {

    var chars = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%¨&*()_[]><?:";

    var password = "";

    var array = new Uint8Array(passwordlenght);

    window.crypto.getRandomValues(array);

    for (var i = 0 ; i < passwordlenght; i++) {
        password += chars[array[i] % chars.length];
    }

document.getElementById('password').value = password;

}

document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("button"); 
    button.addEventListener("click", (event) => { event.preventDefault(); // impede envio do formulário 
        getSecurePassword(); // gera senha ao clicar 
        }); 
});