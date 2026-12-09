const TRIGGER_MENU = document.getElementById('tigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')

TRIGGER_MENU.addEventListener('click', (e) => {
    POPUP_MENU.classList.add('active')
})