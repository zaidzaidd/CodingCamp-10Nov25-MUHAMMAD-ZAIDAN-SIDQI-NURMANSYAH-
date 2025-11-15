console.log("Hello, World");

let todos = [];

function addTodo() {
    const todoinput = document.getElementById("todo-input");   // ✔ diperbaiki
    const todoDate = document.getElementById("todo-date");

    console.log("Input:", todoinput.value);  // ✔ variabel + value benar
    console.log("Date:", todoDate.value);

    /// Validation
    if (todoinput.value === '' || todoDate.value === ''){
        alert("Please enter both todo item and due date.");
    } else {
        /// Add todo item to the list
        todos.push({ 
            text: todoinput.value,
            date: todoDate.value

         });

        todoinput.value = '';
        todoDate.value = '';

        renderTodos();
    }
}

/// function to reader todo items to the DOM
function renderTodos() {
    const todolist = document.getElementById('todo-list');

    // Clear existing list
    todolist.innerHTML = '';
    // Render each item
    todos.forEach((todo) => {
        todolist.innerHTML += `
            <li>
                <p class="text-2xl">${todo.text} 
                <span class="text-sm text-gray-500">(${todo.date})</span></p>
                <hr />
            </li>
        `;
    });
}
/// function to clear all todo items
function cleartodos() {
    todos = [];
    renderTodos();

}
/// Placeholder for future edit functionality
function filterTodos() { }
