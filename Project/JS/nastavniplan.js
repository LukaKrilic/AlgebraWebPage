
const table = document.querySelector("#predmeti-table");
const predmeti = document.querySelector("#predmeti");
const brisanje = document.querySelector("#del-btn");

ucitajPredmete();

function ucitajPredmete() {
    fetch("https://www.fulek.com/data/api/supit/curriculum-list/hr", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
    })
    .then((response) => response.json())
    .then((result) => {console.log(result); popuni(result.data)})
    .catch((error) => console.error(error))

    function popuni(data) {
        data.forEach(pred => {
        let option = document.createElement("option");

        option.text = pred.kolegij;
        option.value = pred.id;
        predmeti.add(option);
        })
    }
    
    predmeti.addEventListener("change", () => {
        console.log(predmeti.value)
        fetch("https://www.fulek.com/data/api/supit/get-curriculum/" + predmeti.value, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        })
        .then((response) => response.json())
        .then((result) => dodajNaTable(result.data))
    })
}

function dodajNaTable(c) {
    let row = table.insertRow(1);
    
    let kolegij = row.insertCell();
    let ects = row.insertCell();
    let sati = row.insertCell();
    let pred = row.insertCell();
    let vjezb = row.insertCell();
    let tip = row.insertCell();
    let button = row.insertCell();

    kolegij.innerHTML = c.kolegij;
    ects.innerHTML = c.ects;
    sati.innerHTML = c.sati;
    pred.innerHTML = c.predavanja;
    vjezb.innerHTML = c.vjezbe;
    tip.innerHTML = c.tip;
    button.innerHTML = `<button type="button" class="btn btn-danger" onclick="deleteRow()">Delete</button>`;

    kolegij.style.fontWeight = 'bold';
    SumaUpdate();
}

function deleteRow() {
    table.deleteRow(1);
    SumaUpdate();
}

function SumaUpdate() {
    let row = table.rows[table.rows.length-1];
    for (let i = 1; i <= 4; i++) {
        let cell = row.cells[i];
        cell.innerHTML = Sum(i);
    }
}

function Sum(colIndex) {
    let sum = 0;
    for (let i = 1; i < table.rows.length-1; i++) {
        sum += parseInt(table.rows[i].cells[colIndex].innerHTML);
    }
    return sum;
}
