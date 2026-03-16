let logos = document.querySelectorAll('.fc3 img');
for (let i = 0; i < logos.length; i++) {
    if (i < 3) {
        logos[i].style = 'transform: translateX(10.5rem); height: 10rem; width: 10rem;';
    }
    else {
        logos[i].style = 'height: 10rem; width: 100%;'
    }
}

let rightMenuLinks = document.querySelectorAll('.header-menu-right li a');
rightMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        let elementForScroll = document.querySelector(`#${link.dataset.scroll}`);
        let topPositionOfElement = elementForScroll.offsetTop;
        window.scrollTo({
            top: topPositionOfElement,
            left: 0,
            behavior: 'smooth'
        });
    });
});