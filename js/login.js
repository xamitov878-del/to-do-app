const elForm = document.querySelector(".form");
const elEmail = document.querySelector(".inp__email");
const elPassword = document.querySelector(".inp__pass");
const elEye = document.querySelector(".eye__btn");

elEye.addEventListener("click", (e) => {
    e.preventDefault()
    if(elPassword.type == "password"){
        elPassword.type = "text"
        elEye.style.backgroundImage = "url('../img/eyeOff.svg')"
    }else{
        elPassword.type = "password"
        elEye.style.backgroundImage = "url('../img/eyeOn.svg')"
    }
})

elForm.addEventListener("submit", (e) => {
    e.preventDefault()
    login(elEmail.value, elPassword.value)
})

function login(email, password) {
    fetch("http://localhost:5005/user/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "email": email,
            "password": password
        })
    })
        .then(res => res.json())
        .then(data => {

            if (data.token) {
                localStorage.setItem("token", data.token)
                window.location.href = "index.html"
            } else {
                alert("Email or Password Error")
            }
        })
         .catch(err => {
            console.log("Xato", err);
        })
}

