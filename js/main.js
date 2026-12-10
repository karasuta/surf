const menuBtn = document.querySelector('.menu__btn');
const menu = document.querySelector('.menu');
menuBtn.addEventListener('click',()=>{
    console.log('click')
    menu.classList.toggle('menu--open')
});