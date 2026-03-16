let labelObavijesti = document.querySelector('.label-obavijesti');
let inputObavijesti = labelObavijesti.nextElementSibling;
inputObavijesti.style.display = 'inline';
inputObavijesti.style.marginLeft = '1rem';

let kontakt = document.querySelector('#contact-info');
let kontaktResp = document.querySelector('#contact-info-resp');
let kontaktContainer = document.querySelector('.kontakt-container');
let inputsTxt = document.querySelectorAll('.txt');

const kontaktSetup = element => {
    element.addEventListener('click', () => {
        kontaktContainer.style.display = "flex";

        inputsTxt.forEach(element => {
            element.addEventListener('mouseover', () => {
                element.style.border = '.5rem solid rgba(65, 17, 222, 0.71)';
            });
            element.addEventListener('mouseout', () => {
                element.style.border = 'none';
            });
        });

        let btnOdustani = document.querySelector('.odustani');
        btnOdustani.addEventListener('click', () => {
            kontaktContainer.style.display = "none";

            inputsTxt.forEach(element => {
                element.value = "";
            });
        });

        window.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                kontaktContainer.style.display = 'none';

                inputsTxt.forEach(element => {
                    element.value = "";
                });
            }
        });
    });
}

kontaktSetup(kontakt);
kontaktSetup(kontaktResp);