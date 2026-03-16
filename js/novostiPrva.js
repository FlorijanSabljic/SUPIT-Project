let images = document.querySelectorAll('.i12 img');

images.forEach(image => {
    image.addEventListener('click', event => {

        let selectedImage = event.target;
        let selectedImageClass = selectedImage.getAttribute('class');
        console.log(selectedImageClass);



        let sliderBackground = document.querySelector('.slider-background');
        sliderBackground.style.display = 'flex';

        window.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                sliderBackground.style.display = 'none';
            }
        });

        let rightBtn = sliderBackground.querySelector('.btn-right');
        let leftBtn = sliderBackground.querySelector('.btn-left');

        let pictures = sliderBackground.querySelectorAll('img');

        pictures.forEach(picture => {
            if (picture.getAttribute('class') === selectedImageClass) {
                picture.style.display = 'block';
            }
            else {
                picture.style.display = 'none';
            }
        });

        rightBtn.addEventListener('click', () => {
            pictures[1].style.display = 'block'
            pictures[0].style.display = 'none';
        });

        leftBtn.addEventListener('click', () => {
            pictures[1].style.display = 'none'
            pictures[0].style.display = 'block';
        });
    });
});
