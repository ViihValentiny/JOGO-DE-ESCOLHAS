function escolherPersonagem(personagem) {

    localStorage.clear();

    localStorage.setItem(
        "personagem",
        personagem
    );

    localStorage.setItem(
        "pistas",
        "0"
    );

    localStorage.setItem(
        "confianca",
        "0"
    );

    localStorage.setItem(
        "itens",
        ""
    );

    if (personagem === "luna") {

        window.location.href = "p01.html";

    } else {

        window.location.href = "p13.html";

    }

}


function adicionarPista() {

    let pistas =
        Number(
            localStorage.getItem("pistas") || 0
        );

    localStorage.setItem(
        "pistas",
        pistas + 1
    );

}


function adicionarConfianca(valor) {

    let confianca =
        Number(
            localStorage.getItem("confianca") || 0
        );

    localStorage.setItem(
        "confianca",
        confianca + valor
    );

}


function adicionarItem(item) {

    let itens =
        localStorage.getItem("itens") || "";

    let lista =
        itens ? itens.split("|") : [];

    if (!lista.includes(item)) {

        lista.push(item);

    }

    localStorage.setItem(
        "itens",
        lista.join("|")
    );

}


function temItem(item) {

    let itens =
        localStorage.getItem("itens") || "";

    return itens
        .split("|")
        .includes(item);

}


function status() {

    const pistas =
        document.getElementById("pistas");

    const confianca =
        document.getElementById("confianca");

    const itens =
        document.getElementById("itens");


    if (pistas) {

        pistas.textContent =
            localStorage.getItem("pistas") || 0;

    }


    if (confianca) {

        confianca.textContent =
            localStorage.getItem("confianca") || 0;

    }


    if (itens) {

        let lista =
            localStorage.getItem("itens") || "";

        if (lista) {

            itens.innerHTML =
                lista
                .split("|")
                .map(
                    item =>
                    `<span class="item">${item}</span>`
                )
                .join("");

        } else {

            itens.textContent =
                "Nenhum";

        }

    }

}


document.addEventListener(
    "DOMContentLoaded",
    status
);