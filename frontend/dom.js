const title = document.querySelector('.input--title');
const description = document.querySelector('.input--description');
const status = document.querySelector('.input--status');
const btn = document.querySelector('.btn');
const rows = document.querySelector('.rows');
const deleteTodo = document.querySelector('.delete');
const editTodo = document.querySelector('.edit');
const modal = document.querySelector('.modal');
const backdrop = document.querySelector('.backdrop');
const update = document.querySelector('.update');

const editTitle = document.querySelector('.edit--title');
const editDescription = document.querySelector('.edit--description');
const editCompleted = document.querySelector('.edit--completed');

export {
    title, description, status, btn, rows, deleteTodo,
    editTodo, modal, backdrop, update,
    editCompleted, editTitle, editDescription
}