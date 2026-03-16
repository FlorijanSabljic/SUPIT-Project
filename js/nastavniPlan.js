// let btnAddSubject = document.querySelector('.add-subject');
// let totalItem = document.querySelector('.total');
// let headingItem = document.querySelector('.heading-list-item');

// let totalEctsDiv = document.querySelector('#ects-ukupno');
// let totalSatiDiv = document.querySelector('#sati-ukupno');
// let totalPredavanjaDiv = document.querySelector('#predavanja-ukupno');
// let totalVjezbeDiv = document.querySelector('#vjezbe-ukupno');

// let totalEctsText = Number(totalEctsDiv.innerText);
// let totalSatiText = Number(totalSatiDiv.innerText);
// let totalPredavanjaText = Number(totalPredavanjaDiv.innerText);
// let totalVjezbeText = Number(totalVjezbeDiv.innerText);

// totalEctsText = 0;
// totalSatiText = 0;
// totalPredavanjaText = 0;
// totalVjezbeText = 0;

// btnAddSubject.addEventListener('click', () => {
//     let inputSubject = document.querySelector('.upisi-kolegij');
//     let inputSubjectValue = inputSubject.value;

//     if (inputSubjectValue === "") return;
//     else {
//         let ul = document.querySelector('.subjects');
//         let li = document.createElement('li');
//         let ects = Math.floor(Math.random() * 6) + 1;
//         let sati = 60;
//         let predavanja = 2;
//         let vjezbe = 2;
//         let tip = ["Obavezni", "Izborni"];
//         let randomTip = tip[Math.floor(Math.random() * 2)];
//         li.innerHTML = `<div>
//                         <button onclick="deleteSubject(this)" class="delete-subject">Delete</button>
//                         ${inputSubjectValue}
//                     </div>
//                     <div>
//                         <div id="ects">${ects}</div>
//                         <div id="sati">${sati}</div>
//                         <div id="predavanja">${predavanja}</div>
//                         <div id="vjezbe">${vjezbe}</div>
//                         <div id="tip">${randomTip}</div>
//                     </div>`;

//         li.setAttribute('class', 'subject-item');


//         totalEctsText += ects;
//         totalEctsDiv.innerText = totalEctsText;
//         totalSatiText += sati;
//         totalSatiDiv.innerText = totalSatiText;
//         totalPredavanjaText += predavanja;
//         totalPredavanjaDiv.innerText = totalPredavanjaText;
//         totalVjezbeText += vjezbe;
//         totalVjezbeDiv.innerText = totalVjezbeText;

//         totalItem.style.display = 'grid';
//         headingItem.style.display = 'grid';
//         ul.appendChild(li);
//     }
// });

// const deleteSubject = (element) => {
//     let parentLi = element.closest('.subject-item');
//     let ectsRemove = Number(parentLi.querySelector('#ects').innerText);
//     let satiRemove = Number(parentLi.querySelector('#sati').innerText);
//     let predavanjaRemove = Number(parentLi.querySelector('#predavanja').innerText);
//     let vjezbeRemove = Number(parentLi.querySelector('#vjezbe').innerText);

//     totalEctsText -= ectsRemove;
//     totalEctsDiv.innerText = totalEctsText;
//     totalSatiText -= satiRemove;
//     totalSatiDiv.innerText = totalSatiText;
//     totalPredavanjaText -= predavanjaRemove;
//     totalPredavanjaDiv.innerText = totalPredavanjaText;
//     totalVjezbeText -= vjezbeRemove;
//     totalVjezbeDiv.innerText = totalVjezbeText;

//     parentLi.remove();

//     if (totalEctsText === 0) {
//         totalItem.style.display = 'none';
//         headingItem.style.display = 'none';
//     }

// }




