const form = document.querySelector("form")
const loginInput = document.querySelector("#login")
const password = document.querySelector("#password");
const submitBtn = document.querySelector("#submitBtn");
const errorText = document.querySelector(".error");

let loginInputValue = ''
let passwordInputValue = ''

submitBtn.disabled = true;

const btnDisable = (login, password) => {
    if (login.trim() && password.trim()) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }

}


loginInput.addEventListener("input", (e) => { 
    loginInputValue = e.target.value
    btnDisable(loginInputValue, passwordInputValue)
})


password.addEventListener("input", (e) => {
    passwordInputValue = e.target.value
    btnDisable(loginInputValue, passwordInputValue)
});

const user = {
    login: 'maxa',
    password: '6969',
    group: "front 1.0",
    coin: "1222",
    status: "active",
    hp: "6000"
}
localStorage.setItem('user', JSON.stringify(user));

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    if(Number(user.password) === Number(passwordInputValue) && user.login === loginInputValue){
        window.location.href = 'http://127.0.0.1:5500/about.html';
    } else {
        errorText.style.display = 'block';


       

    }
})