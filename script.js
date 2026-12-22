function dropDown(){

    var button = document.getElementById("dropDownIcon");
    var menu = document.getElementById("dropDownMenu");

    button.classList.toggle("open");
    menu.classList.toggle("open");
}

if('virtualKeyboard' in navigator) {
  navigator.virtualKeyboard.overlaysContent = true;
}