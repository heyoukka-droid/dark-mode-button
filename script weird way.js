console.log('yu suck')

const background = document.querySelector('html')
const button = document.querySelector('.button-background');
button.addEventListener('click', function(){
    button.classList.toggle('button-active');
    background.classList.toggle('html-background');
})