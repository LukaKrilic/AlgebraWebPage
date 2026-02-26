(() => {
    const prijavaForm = document.querySelector("#prijava");
    const ime = document.querySelector("#korisnickoIme");
    const loz = document.querySelector("#lozinka");
    const poruka = document.querySelector('.poruka');

    prijavaForm.addEventListener("submit", (e) => {
        e.preventDefault();
        prijava();
    })

    function prijava() {
        const podatci = {
            username: ime.value,
            password: loz.value
        }

        fetch("https://www.fulek.com/data/api/user/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(podatci)
        })
        .then((odgovor) => odgovor.json())
            .then(async (rezultat) => {
                console.log(rezultat)
                poruka.textContent = 'Uspješna prijava :) Na pocetnu stranicu za 3,2,1...';
                storeTokenToSessionStorage(rezultat.data.token);
                await sleep(2000);
                location.replace('/Pocetna.html')
            })
            .catch(() => poruka.textContent = 'User not found')

        function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        function storeTokenToSessionStorage(token) {
            sessionStorage.setItem("token", token)
        }
    }
})()



