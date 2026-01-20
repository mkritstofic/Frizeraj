const forma = document.getElementById("forma");
const lista = document.getElementById("lista");
const porukaDiv = document.getElementById("poruka");

function prikaziPoruku(text, boja = "green") {
    porukaDiv.textContent = text;
    porukaDiv.style.color = boja;
    setTimeout(() => porukaDiv.textContent = "", 3000);
}

function ucitaj() {
    fetch("/termini")
    .then(res => res.json())
    .then(data => {
        lista.innerHTML = "";
        data.forEach(t => {
            const li = document.createElement("li");
            li.textContent = `${t.ime} - ${t.datum} ${t.vrijeme} (${t.napomena || ""}) `;
            li.innerHTML += `<a href="#" onclick="obrisi(${t.id})" style="color:red; margin-left:5px;">Obriši</a>`;
            li.innerHTML += `<a href="#" onclick="uredi(${t.id})" style="color:blue; margin-left:5px;">Uredi</a>`;
            lista.appendChild(li);
        });
    });
}

function obrisi(id) {
    fetch("/obrisi/" + id)
    .then(res => res.json())
    .then(() => {
        ucitaj();
        prikaziPoruku("Termin obrisan!", "red");
    });
}

function uredi(id) {
    fetch("/termini")
    .then(res => res.json())
    .then(data => {
        const t = data.find(x => x.id == id);
        if(t) {
            forma.ime.value = t.ime;
            forma.datum.value = t.datum;
            forma.vrijeme.value = t.vrijeme;
            forma.napomena.value = t.napomena;
            forma.onsubmit = function(e) {
                e.preventDefault();
                fetch("/uredi/" + id, {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({
                        ime: forma.ime.value,
                        datum: forma.datum.value,
                        vrijeme: forma.vrijeme.value,
                        napomena: forma.napomena.value
                    })
                })
                .then(res => res.json())
                .then(() => {
                    ucitaj();
                    prikaziPoruku("Termin uređen!");
                    forma.reset();
                    forma.onsubmit = submitForma;
                });
            }
        }
    });
}

function submitForma(e) {
    e.preventDefault();
    const data = {
        ime: forma.ime.value,
        datum: forma.datum.value,
        vrijeme: forma.vrijeme.value,
        napomena: forma.napomena.value
    };
    fetch("/dodaj", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => {
        ucitaj();
        prikaziPoruku("Termin dodan!");
        forma.reset();
    });
}

forma.addEventListener("submit", submitForma);

ucitaj();
