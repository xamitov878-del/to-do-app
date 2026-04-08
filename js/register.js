const elUseName = document.querySelector(".inp__user");
const elPhone = document.querySelector(".inp__phone");
const elEmail = document.querySelector(".inp__email");
const elPass = document.querySelector(".inp__pass");
const elForm = document.querySelector(".form");
const elEye = document.querySelector(".eye__btn");

elEye.addEventListener("click", (e) => {
    e.preventDefault()
    if(elPass.type == "password"){
        elPass.type = "text"
        elEye.style.backgroundImage = "url('../img/eyeOff.svg')"
    }else{
        elPass.type = "password"
        elEye.style.backgroundImage = "url('../img/eyeOn.svg')"
    }
})

elForm.addEventListener("submit", (e) => {
    e.preventDefault()
    register(elUseName.value, elPhone.value, elEmail.value, elPass.value);
})


function register(name, phone, email, pass) {
    fetch("http://localhost:5005/user/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "user_name": name,
            "phone": phone,
            "email": email,
            "password": pass
        })
    })
        .then(res => res.json())
        .then(data => {
            localStorage.setItem("token", data.token)
            window.location.href = "index.html"
        })
        .catch(err => {
            console.log("Xato", err);
        })
}
