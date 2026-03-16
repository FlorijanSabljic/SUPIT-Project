$(() => {
    let $openLeftMenuBtn = $('.ddmenu-left');
    let $closeLeftMenuBtn = $('.ddmenu-left-close')
    let $ddmenuLeft = $('.ddmenu-left-resp');
    $openLeftMenuBtn.on('click', () => {
        $openLeftMenuBtn.hide();
        $ddmenuLeft.css('display', 'flex');
        $closeLeftMenuBtn.on('click', () => {
            $ddmenuLeft.css('display', 'none');
            $openLeftMenuBtn.show();
        });
    });

    let $openRigthMenuBtn = $('.ddmenu-right');
    let $closeRighrMenuBtn = $('.ddmenu-right-close');
    let $ddmenuRight = $('.ddmenu-right-resp');
    $openRigthMenuBtn.on('click', function () {
        $(this).hide();
        $ddmenuRight.css('display', 'flex');
        $closeRighrMenuBtn.on('click', () => {
            $ddmenuRight.css('display', 'none');
            $(this).show();
        });
    })
});