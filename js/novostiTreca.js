let labelObavijesti = document.querySelector('.label-obavijesti');
let inputObavijesti = labelObavijesti.nextElementSibling;
inputObavijesti.style.display = 'inline';
inputObavijesti.style.marginLeft = '1rem';

let kontakt = document.querySelector('#kontakt');
let kontaktContainer = document.querySelector('.kontakt-container');
kontakt.addEventListener('click', () => {
    kontaktContainer.style.display = "block";

    let btnOdustani = document.querySelector('.odustani');
    btnOdustani.addEventListener('click', () => {
        kontaktContainer.style.display = "none";
    });
});
