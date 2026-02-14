// script.js
const question = {
  image: 'image.gif',
  question: 'Veut tu être ma Valentine 💘💘🥰',
  reponse: 'oui' // ou 'non'
};

document.getElementById('image').src = question.image;
document.getElementById('question').innerText = question.question;

document.getElementById('oui').addEventListener('click', () => {
  checkReponse('oui');
});

document.getElementById('non').addEventListener('click', () => {
  checkReponse('non');
});

function checkReponse(reponse) {
  if (reponse === 'oui') {
   // document.getElementById('resultat').innerHTML = '<img src="image-oui.jpg" alt="Image Oui"><br>Correct !';
    document.getElementById('image').src= 'image-oui.gif';
    document.getElementById('resultat').innerText='YOUUPPIIII !!!! 💖🎊🥰🎊';
    document.getElementById('oui').disabled = true;
    document.getElementById('non').disabled = true;
    document.getElementById('oui').remove();
    document.getElementById('non').remove();
    document.getElementById('question').remove();
  } else {
    let ouiButton = document.getElementById('oui');
    let nonButton = document.getElementById('non');

    nonButton.style.position = 'absolute';
    nonButton.style.top = Math.floor(Math.random() * 300) + 'px';
    nonButton.style.left = Math.floor(Math.random() * 300) + 'px';
  }
}