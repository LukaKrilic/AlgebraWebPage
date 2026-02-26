if (!sessionStorage.getItem("token")) {
    document.querySelector("#nastavni-plan").style.display = "none";
    document.querySelector("#prijava-btn").innerHTML = `Prijavi se <i class="bi bi-box-arrow-in-right icon1"></i>`;
}

function odjava() {
    sessionStorage.clear()
}