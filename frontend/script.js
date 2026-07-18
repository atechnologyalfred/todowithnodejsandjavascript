'use strict';
import { title, description, status, btn, rows, deleteTodo, editTodo, modal, backdrop, update, editCompleted, editDescription, editTitle } from './dom.js';

document.addEventListener('DOMContentLoaded', getAllTodos)
let allData;
let currentTodoId = null;

update.addEventListener('click', async (e) => {
    e.preventDefault();

    if (!currentTodoId) return;

    const getTitle = editTitle.value;
    const getDescription = editDescription.value;
    const getCompleted = editCompleted.value;

    const res = await fetch(`http://localhost:5000/update-todo/${currentTodoId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: getTitle, description: getDescription, status: getCompleted })
    });

    if (!res.ok) {
        const data = await res.json();
        return alert(data.message || 'Update failed');
    }

    await getAllTodos();
    backdrop.style.display = 'none';
    currentTodoId = null;
});

//create a new todo
btn.addEventListener('click', async (e) => {
    e.preventDefault()

    const todo = {
        title: title.value,
        description: description.value,
        status: status.value,
    }
    const todoJson = JSON.stringify(todo)


    //add new todo to the api
    try {
        const res = await fetch('http://127.0.0.1:5000/post-todo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: todoJson

        });

        const data = await res.json();
        if (!res.ok) {
            return alert(data.message)
        }
        alert(data.message)

        title.value = "";
        description.value = "";
        status.value = "";
    } catch (err) {
        console.error(err);

    }

    await getAllTodos()

})

//get all todos
async function getAllTodos() {
    rows.innerHTML = ""
    try {
        const res = await fetch('http://127.0.0.1:5000/get-all-todos');
        const data = await res.json();
      const  sorted = data.sort((a,b)=> b.id - a.id)
        allData = data;

        sorted.forEach((d, i) => {

            let html = ` <span class="sn"></span>
            <span class=" title">${d.title}</span>
            <span class=" description">${d.description}</span>
            <span class=" status">${d.status}</button></span>
            <button  class="edit"   data-num=${d.id}>Edit</button>
            <button class="delete"  data-num=${d.id}>Delete</button>`

            rows.insertAdjacentHTML('afterbegin', html)
        })


    } catch (err) {
        console.error(err)
    }
}








//event delegation
rows.addEventListener('click', async (e) => {

    //delete functionality

    const del = e.target.classList.contains('delete');
    if (del) {
        const id = e.target.dataset.num;

        const res = await fetch(`http://127.0.0.1:5000/delete-todo/${id}`, {
            method: 'DELETE'
        })
        const data = await res.json()
        const willDelete = confirm('Are you sure');
        if (willDelete) {
            alert(data.message)
            await getAllTodos()
        } else {
            alert('deleted aborted')
        }
    }

    //update functionality
    const edit = e.target.classList.contains('edit');
    if (edit) {
        backdrop.style.display = 'block';
        const id = e.target.dataset.num;
        currentTodoId = id;
        const editOne = allData.find(data => data.id === +id)
        editTitle.value = editOne.title
        editDescription.value = editOne.description
        editCompleted.value = editOne.status
    }




})