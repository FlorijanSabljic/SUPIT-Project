let nastavniPlan = document.querySelector('#nastavni-plan');
let nastavniPlanResp = document.querySelector('#nastavni-plan-resp');

const odjaviSe = buttonOdjaviSe => {

    localStorage.removeItem('token');
    localStorage.removeItem('username');

    let odjaviSeParent = buttonOdjaviSe.closest('li');
    odjaviSeParent.innerHTML = `<a href="prijava.html">Prijavi se</a>`;

    nastavniPlan.style.display = 'none';
    nastavniPlanResp.style.display = 'none';

    location.assign('../html/prvaStranica.html');

};

if (localStorage.getItem('token')) {
    nastavniPlan.style.display = 'flex';
    nastavniPlanResp.style.display = 'flex';

    let username = localStorage.getItem('username');

    let prijaviSe = document.querySelector('.header-menu-left li:first-child');
    prijaviSe.innerHTML = `<button 
                                onclick="odjaviSe(this)"
                                style="
                                    color: coral;
                                    background-color:
                                    transparent; border: none;
                                    font-size: 1.6rem;
                                    font-weight: bold;
                                    cursor: pointer;">
                            Odjavi se
                            <br>
                            <span style="color: lightblue;">${username}</span>
                            </button>`;

    let prijaviSeResp = document.querySelector('.ddmenu-left-resp li:nth-child(2)');

    prijaviSeResp.innerHTML = `<button 
                                onclick="odjaviSe(this)"
                                style="
                                    color: coral;
                                    background-color:
                                    transparent; border: none;
                                    font-size: 1rem;
                                    font-weight: bold;
                                    cursor: pointer;">
                            Odjavi se
                            <br>
                            <span style="color: lightblue;">${username}</span>
                            </button>`;
}
