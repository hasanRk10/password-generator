const btnElement = document.querySelector(".btn");
const inputElement = document.getElementById("input");
const copyIconElement = document.querySelector(".fa-copy");
const alertElement = document.querySelector(".alert-container");
const eyeElement = document.getElementById("eyeBtn");

eyeElement.addEventListener("click", ()=>{
    inputElement.type = "text"

    setTimeout(() =>{
        inputElement.type = "password"
    }, 3000)
})

copyIconElement.addEventListener("click", () => {
  copyPassword();
  if (inputElement.value) {
    alertElement.classList.remove("active");
    setTimeout(() => {
      alertElement.classList.add("active");
    }, 2000);
  }
});
btnElement.addEventListener("click", () => {
  createPassword();
});

function createPassword() {
  const character =
    "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const passwordLength = 14;
  let password = "";
  for (let i = 0; i < passwordLength; i++) {
    const randomNumber = Math.floor(Math.random() * character.length);
    password += character.substring(randomNumber, randomNumber + 1);
    console.log(randomNumber, password);
  }
  inputElement.value = password;
  inputElement.type ="password"
//   alertElement.innerText = password + " copied!";
}

function copyPassword() {
  inputElement.select();
  inputElement.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(inputElement.value);
  alertElement.innerText =  "Password copied!";
}
