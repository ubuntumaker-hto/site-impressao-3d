(() => {
    "use strict";

    const ano = document.querySelector("#anoAtual");

    if (ano) {
        ano.textContent = String(new Date().getFullYear());
    }
})();
