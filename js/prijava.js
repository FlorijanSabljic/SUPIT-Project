// ADRESE API-a ZA PRIJAVU I REGISTRACIJU

const apiReg = 'https://www.fulek.com/data/api/user/register';
const apiLog = 'https://www.fulek.com/data/api/user/login';

// KLASA ZA KREIRANJE KORISNIKA

class User {
    constructor(username, password) {
        this.username = username;
        this.password = password;
    }
}

const createUser = (username, password) => new User(username, password);
const loginUser = (username, password) => new User(username, password);

// DODAJEM EVENT DA SE NA KLIK RADI SWITCH IZMEDU PRIJAVA PROZORA I REGISTRACIJA PROZORA

let regBtn = document.querySelector('#registration-btn');
regBtn.addEventListener('click', () => {
    let regContainer = document.querySelector('.reg');
    regContainer.style.display = 'block';
    let logContainer = document.querySelector('.log');
    logContainer.style.display = 'none';

    let logBtn = document.querySelector('#login-btn');
    logBtn.addEventListener('click', () => {
        regContainer.style.display = 'none';
        logContainer.style.display = 'block';
    })
});

// RADIM LISTU U KOJOJ ĆE SE ISPISIVATI GREŠKE PRI UNOSU KORISNIČKOG IMENA ILI LOZINKE I ISTO TAKO ĆE SE ISPISIVATI AKO JE REGISTRACIJA USPJEŠNA

let formReg = document.querySelector('.reg form');

let ulReg = document.createElement('ul');
ulReg.classList.add('message');
formReg.appendChild(ulReg);

let liReg = document.createElement('li');
ulReg.appendChild(liReg);

// RADIM LISTU U KOJOJ ĆE SE ISPISIVATI GREŠKE PRI UNOSU KORISNIČKOG IMENA ILI LOZINKE I ISTO TAKO ĆE SE ISPISIVATI AKO JE PRIJAVA USPJEŠNA

let formLog = document.querySelector('.log form');

let ulLog = document.createElement('ul');
ulLog.classList.add('message');
formLog.appendChild(ulLog);

let liLog = document.createElement('li');
ulLog.appendChild(liLog);

// PRIJAVA I REGISTRACIJA

let registerButton = document.querySelector('.reg button');

registerButton.addEventListener('click', event => {
    let regBtnElement = event.target;
    let regForm = regBtnElement.closest('form');
    let username = regForm.querySelector('input[name="username"]').value;
    let password = regForm.querySelector('input[name="password"]').value;

    if (username.length >= 8 && password.length >= 4) {

        const payload = JSON.stringify(createUser(username, password));

        fetch(apiReg, {
            method: 'post',
            headers: {
                'content-type': 'application/json'
            },
            body: payload
        })
            .then(response => response.json())
            .then(data => {
                let regErrors = data.errorMessages;
                if (regErrors[0] === 'User exists!') {
                    liReg.setAttribute('class', 'message-item-red');
                    liReg.innerText = 'Korisnik već postoji >>> Prijavi se';
                }
                else {
                    liReg.setAttribute('class', 'message-item-green');
                    liReg.innerText = 'Registracija uspješna >>> Prijavi se';
                }
            });
    }
    else {
        liReg.setAttribute('class', 'message-item-red');
        liReg.innerText = 'Korisničko ime minimalno 8, a lozinka minimalno 4 znakova';
    }

    document.querySelector('#login-btn').addEventListener('click', () => {
        liReg.innerText = "";
        clearInputs();
    });

});

let loginButton = document.querySelector('.log button');

loginButton.addEventListener('click', event => {

    let logBtnElement = event.target;
    let logForm = logBtnElement.closest('form');
    let username = logForm.querySelector('input[name="username"]').value;
    let password = logForm.querySelector('input[name="password"]').value;

    if (username.length >= 8 && password.length >= 4) {

        const payload = JSON.stringify(loginUser(username, password));

        fetch(apiLog, {
            method: 'post',
            headers: {
                'content-type': 'application/json'
            },
            body: payload
        })
            .then(response => response.json())
            .then(data => {

                if (data.isSuccess === false) {
                    liLog.setAttribute('class', 'message-item-red');
                    liLog.innerText = 'Korisnik ne postoji >>> Registriraj se';
                }
                else {
                    localStorage.setItem('token', data.data.token);
                    localStorage.setItem('username', username);
                    liLog.setAttribute('class', 'message-item-green');
                    liLog.innerText = 'Prijava uspješna :), početna stranica za 3, 2, 1...';
                    setTimeout(() => {
                        location.assign('../html/prvaStranica.html');
                    }, 3000);
                }
            });
    }
    else {
        liLog.setAttribute('class', 'message-item-red');
        liLog.innerText = 'Korisničko ime minimalno 8, a lozinka minimalno 4 znakova';
    }

    document.querySelector('#registration-btn').addEventListener('click', () => {
        liLog.innerText = "";
        clearInputs();
    });
});

const clearInputs = () => {
    let clearRegForm = formReg.querySelectorAll('input');
    clearRegForm.forEach(input => {
        input.value = "";
        input.addEventListener('click', event => {
            liReg.innerText = "";
        });
    });

    let clearLogForm = formLog.querySelectorAll('input');
    clearLogForm.forEach(input => {
        input.value = "";
        input.addEventListener('click', event => {
            liReg.innerText = "";
        });
    });
}

// -----------------------------------------------------------

// POPUNJAVAM LISTU OVISNO O UNESENIM PODACIMA ZA REGISTRACIJU

// let registerBtn = document.querySelector('.reg button');
// registerBtn.addEventListener('click', event => {

//     let userCreate = false;
//     let userExists = false;

//     const createUser = (username, password) => {
//         return new User(username, password);
//     };

//     let usernameReg = document.querySelector('.reg input[name="username"]').value;
//     let passwordReg = document.querySelector('.reg input[name="password"]').value;

//     if (usernameReg.length >= 8 && passwordReg.length >= 4) {
//         if (users.length !== 0) {

//             //AKO JE ISPRAVNO UNESENO KORISNIČKO IME I LOZINKA TREBAMO PROVIJERITI POSTOJI LI VEĆ TAJ KORISNIČKI RAČUN

//             users.forEach(user => {
//                 if (user.username === usernameReg) {
//                     userExists = true;
//                 }
//             });

//             if (!userExists) {
//                 userCreate = true;
//             }

//             else {
//                 liReg.setAttribute('class', 'message-item-red');
//                 liReg.innerText = 'Korisnik već postoji >>> Prijavi se'
//             }
//         }

//         else {
//             userCreate = true;
//         }
//     }

//     else {
//         liReg.setAttribute('class', 'message-item-red');
//         liReg.innerText = 'Korisničko ime minimalno 8, a lozinka minimalno 4 znakova';
//     }

//     if (userCreate) {
//         users.push(createUser(usernameReg, passwordReg));

//         liReg.setAttribute('class', 'message-item-green');
//         liReg.innerText = 'Registracija uspješna >>> Prijavi se';

//     }


//     document.querySelectorAll('.reg input').forEach(input => {
//         input.innerText = "";
//         input.addEventListener('input', () => {
//             liReg.innerText = "";
//         })
//     })

//     document.querySelector('#login-btn').addEventListener('click', () => {
//         liReg.innerText = "";
//     });
// });



// PROVJERA KAD SE KORISNIK PRIJAVLJUJE

// let loginBtn = document.querySelector('.log button');
// loginBtn.addEventListener('click', event => {

//     let userCanGo = false;

//     let usernameLogin = document.querySelector('input[name="username"').value;
//     let passwordLogin = document.querySelector('input[name="password"').value;

//     if (usernameLogin.length >= 8 && passwordLogin.length >= 4) {
//         if (users.length == 0) {
//             liLog.setAttribute('class', 'message-item-red');
//             liLog.innerText = 'Korisnik ne postoji >>> Registriraj se';
//         }

//         else {
//             users.forEach(user => {
//                 if (user.username === usernameLogin && user.password === passwordLogin) {
//                     userCanGo = true;
//                 }

//                 else if (
//                     (user.username === usernameLogin && user.password !== passwordLogin)
//                     ||
//                     (user.username !== usernameLogin && user.password === passwordLogin)
//                 ) {
//                     liLog.setAttribute('class', 'message-item-red');
//                     liLog.innerText = 'Pogrešna lozinka ili korisničko ime';
//                 }
//             });
//         }
//     }

//     else {
//         liLog.setAttribute('class', 'message-item-red');
//         liLog.innerText = 'Korisničko ime minimalno 8, a lozinka minimalno 4 znakova';
//     }

//     if (userCanGo) {
//         liLog.setAttribute('class', 'message-item-green');
//         liLog.innerText = 'Prijava uspješna';
//         let loginLink = document.querySelector
//         let curriculum = document.querySelector('#nastavni-plan');
//         curriculum.style.display = 'block';

//     }

//     document.querySelectorAll('.log input').forEach(input => {
//         input.innerText = "";
//         input.addEventListener('input', () => {
//             liLog.innerText = "";
//         })
//     })

//     document.querySelector('#registration-btn').addEventListener('click', () => {
//         liLog.innerText = "";
//     });
// });