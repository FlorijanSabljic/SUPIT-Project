$(() => {
    const apiUrl = 'https://www.fulek.com/data/api/supit/curriculum-list/hr';

    const $userToken = localStorage.getItem('token');

    if (!$userToken) location.assign('prvaStranica.html')

    let namesOfSubjects = [];
    let subjects = [];

    let $totalItem = $('.total');
    let $headingItem = $('.heading-list-item');

    let $totalEcts = Number($('#ects-ukupno').text());
    let $totalSati = Number($('#sati-ukupno').text());
    let $totalPredavanja = Number($('#predavanja-ukupno').text());
    let $totalVjezbe = Number($('#vjezbe-ukupno').text());

    $totalEcts = 0;
    $totalSati = 0;
    $totalPredavanja = 0;
    $totalVjezbe = 0;

    const loadSubjects = async () => {
        try {
            const response = await fetch(apiUrl, {
                method: 'get',
                headers: {
                    authorization: `Bearer ${$userToken}`,
                    'content-type': 'application/json',
                }
            });

            const data = await response.json();
            return data.data;
        }
        catch (error) {
            console.log('Greška pri dohvatu podataka');
            return [];
        }
    }

    loadSubjects().then(data => {
        data.forEach(subject => {
            subjects.push(subject);
            namesOfSubjects.push(subject.kolegij);
        })
    });

    const $inputSubjectField = $('.upisi-kolegij');

    $inputSubjectField.autocomplete({
        source: namesOfSubjects,
    });

    const $addSubjectBtn = $('.add-subject');
    $addSubjectBtn.on('click', () => {
        if ($inputSubjectField.val() === "") return;
        else {
            let currSubjectName = $inputSubjectField.val();
            $inputSubjectField.val('');

            const currSubject = subjects.find(subject => subject.kolegij === currSubjectName);
            let ects = currSubject.ects;
            let predavanja = currSubject.predavanja;
            let sati = currSubject.sati;
            let vjezbe = currSubject.vjezbe;
            let tip = currSubject.tip;

            let $ul = $('.subjects');
            let $li = $('<li></li>');
            $li.html(
                `
                    <div>
                        <button class="delete-subject">Delete</button>
                         ${currSubjectName}
                     </div>
                     <div>
                         <div id="ects">${ects}</div>
                         <div id="sati">${sati}</div>
                         <div id="predavanja">${predavanja}</div>
                         <div id="vjezbe">${vjezbe}</div>
                         <div id="tip">${tip}</div>
                    </div>
                `
            );

            $li.addClass('subject-item')

            $headingItem.css('display', 'grid');
            $totalItem.css('display', 'grid');

            $totalEcts += ects;
            $('#ects-ukupno').text($totalEcts);
            $totalSati += sati;
            $('#sati-ukupno').text($totalSati);
            $totalPredavanja += predavanja;
            $('#predavanja-ukupno').text($totalPredavanja);
            $totalVjezbe += vjezbe;
            $('#vjezbe-ukupno').text($totalVjezbe);
            $ul.append($li);

            $li.find('.delete-subject').on('click', function () {

                let parentLi = $(this).closest('.subject-item');

                let ectsRemove = Number(parentLi.find('#ects').text());
                let satiRemove = Number(parentLi.find('#sati').text());
                let predavanjaRemove = Number(parentLi.find('#predavanja').text());
                let vjezbeRemove = Number(parentLi.find('#vjezbe').text());

                $totalEcts -= ectsRemove;
                $('#ects-ukupno').text($totalEcts);
                $totalSati -= satiRemove;
                $('#sati-ukupno').text($totalSati);
                $totalPredavanja -= predavanjaRemove;
                $('#predavanja-ukupno').text($totalPredavanja);
                $totalVjezbe -= vjezbeRemove;
                $('#vjezbe-ukupno').text($totalVjezbe);
                parentLi.remove();

                if ($totalEcts === 0) {
                    $headingItem.css('display', 'none');
                    $totalItem.css('display', 'none');
                }
            })
        }
    });
});

