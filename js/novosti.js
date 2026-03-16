let elementsKrugovi = document.querySelectorAll('.flex-item');
let redniBroj = 0;
elementsKrugovi.forEach((element) => {
    redniBroj++;
    switch (redniBroj) {
        case 1:
            element.addEventListener('click', () => {
                open('novostiPrva.html')
            });
            break;
        case 2:
            element.addEventListener('click', () => {
                open('novostiDruga.html')
            });
            break;
        case 3:
            element.addEventListener('click', () => {
                open('novostiTreca.html')
            });
            break;
        default:
            break;
    }
});