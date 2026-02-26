(() => {
    const registracijaFrom = document.querySelector("#registracija");
    const ime = document.querySelector("#korisnickoIme");
    const loz = document.querySelector("#lozinka");
    const poruka = document.querySelector('.poruka');

    registracijaFrom.addEventListener("submit", (e) => {
        e.preventDefault();
        registriraj();
    })

    function registriraj(){
        const regPodatci = {
            username: ime.value,
            password: loz.value
        }
        
        console.log(regPodatci)

        const odgovor = fetch("https://www.fulek.com/data/api/user/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(regPodatci)
        })
        .then((response) => response.json())
            .then((result) => {
                console.log(result)
                if (result.isSuccess) { location.replace('Prijava.html'); }
                else {   poruka.textContent = 'Korisnik već postoji!'; }
            })
            .catch(() => alert("Greska. :("))
    }
})()