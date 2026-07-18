console.clear()
const express = require('express');
const dotenv = require('dotenv')
const path = require('path');
const cors = require('cors');
dotenv.config()
const app = express();
const port = process.env.PORT ?? 3000
app.use(express.json());
app.use(cors())

const todos = []

app.get('/documentation', (req, res) => {
    res.sendFile(path.join(__dirname, 'documentation.html'));
});

//post a todo

app.post('/post-todo', function (req, res) {
    const { title, description, status } = req.body;
    if (!title || !description || !status) {
        return res.status(400).json({ message: 'All fields required' })
    }
    const todo = {
        id: Date.now(),
        title,
        description,
        status
    }
    todos.push(todo)
    res.status(200).json({ message: 'successfully created todo', data: todo })
})


//view all todos
app.get('/get-all-todos', function (req, res) {
    res.status(200).json(todos);
})


//Delete todo
app.delete('/delete-todo/:id', (req, res) => {
    const findOne = todos.findIndex(todo => todo.id === parseInt(req.params.id));
    if (findOne === -1) {
        return res.status(400).json({ message: 'todo not found' })
    }
    todos.splice(findOne, 1);
    res.status(200).json({ message: 'deleted successfully' })
});




//Update todo
app.put('/update-todo/:id', (req, res) => {
    const { title, description, status } = req.body;
    const id = +req.params.id
    // console.log(id)
    // console.log(typeof id)
    const idx = todos.findIndex(todo => todo.id === id);
    console.log(idx)

    todos[idx] = {
        ...todos[idx],
        title: title,
        description: description,
        status: status
    }

    res.status(200).json({ message: 'Todo updated successfully' })
})




app.get("/students", (req, res) => {
    console.log(req.query)
    return res.json({ message: 'successful' })
})
// app.get("/students/:1", (req, res) => {
//     return res.send('student')
//     // console.log(req.params)
// })




app.listen(port, () => console.log(`Server is running on port ${port}`))