const lettersDelay = ms => {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

const firstPhrase = 'Budi izvrstan u onom što voliš!';

const secondPhrase = 'ZAISKRI';

let typewriterField = document.querySelector('#typewriter');
let typewriterZaiskri = document.querySelector('#zaiskri');
let cursor1 = document.querySelector('#cursor1');
let cursor2 = document.querySelector('#cursor2');

let delayTime = 100;

const writeFirstPhrase = async () => {
    while (true) {
        for (let i = 0; i < firstPhrase.length; i++) {
            typewriterField.innerText = firstPhrase.substring(0, i + 1);
            await lettersDelay(delayTime);
        }
        cursor1.style.display = 'none';

        await lettersDelay(delayTime * 5);

        cursor2.style.display = 'inline';
        for (let i = 0; i < secondPhrase.length; i++) {
            typewriterZaiskri.innerText = secondPhrase.substring(0, i + 1);
            await lettersDelay(delayTime);
        }

        await lettersDelay(delayTime * 10);

        for (let i = secondPhrase.length; i >= 0; i--) {
            typewriterZaiskri.innerText = secondPhrase.substring(0, i - 1);
            await lettersDelay(delayTime);
        }
        cursor2.style.display = 'none';

        await lettersDelay(delayTime * 5);

        cursor1.style.display = 'inline';
        for (let i = firstPhrase.length; i >= 0; i--) {
            typewriterField.innerText = firstPhrase.substring(0, i - 1);
            await lettersDelay(delayTime)
        }
    }
};

writeFirstPhrase();