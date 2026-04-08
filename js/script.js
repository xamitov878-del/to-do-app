const token = localStorage.getItem("token")
const ellogOutBtn = document.querySelector(".right__btn")
const elForm = document.querySelector(".form")
const elList = document.querySelector(".list")
const elInp = document.querySelector(".inp__text")

if (!token) {
    window.location.href = "login.html"
}

ellogOutBtn.addEventListener("click", () => {
    localStorage.removeItem("token")
    window.location.href = "login.html"
})

getTodos(elList)


elForm.addEventListener("submit", (e) => {
    e.preventDefault()
    postTodos(elInp.value)
})


function postTodos(inputValue) {
    fetch("http://localhost:5005/todo", {
        method: "POST",
        headers: {
            'Content-Type': "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            "text": inputValue
        })
    })
        .then(res => res.json())
        .then(() => {
            getTodos(elList)
            elInp.value = ""
        })
}

function getTodos(list) {
    fetch("http://localhost:5005/todo", {
        method: "GET",
        headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    })
        .then(res => res.json())
        .then(data => {
            elList.innerHTML = ""
            renderTodos(list, data)
        })
}

function renderTodos(list, array) {
    array.forEach((element, index) => {
        list.innerHTML += `
        <li class="item">

         <div><span class="span">${index + 1}</span>${element.text}</div> 

         <div class="btn__box"><button class="btn__edit" data-edit-todo=${element.id}></button> <button class="btn__delete" data-delete-todo=${element.id}></button></div>

        </li>
        `
    });
}

function deleteTodos(elementId) {
    fetch(`http://localhost:5005/todo/${elementId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    })
        .then(res => res.json())
        .then(() => {
            getTodos(elList)
        })
}

elList.addEventListener("click", (evt) => {
    const deleteBtn = evt.target.closest(".btn__delete");
    if (deleteBtn) {
        const deleteId = deleteBtn.dataset.deleteTodo
        deleteTodos(deleteId)
    }

    const editTodo = evt.target.closest(".btn__edit")

    if(editTodo){
        const editId = editTodo.dataset.editTodo
        editTodos(editId)
    }
})



function editTodos(elementId) {
    let editValue = prompt("Edit Task...")
    fetch(`http://localhost:5005/todo/${elementId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body:JSON.stringify({
            "text":  editValue
        })
    })
        .then(res => res.json())
        .then(() => {
            getTodos(elList)
        })
}
