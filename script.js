const background = document.querySelector('html')
const buttonBackground = document.querySelector('.button-background')
const button = document.querySelector('.circle');

buttonBackground.addEventListener('click', function(){
    button.classList.toggle('button-active');
    button.classList.toggle('button-inactive');
    background.classList.toggle('html-background-active');
})

