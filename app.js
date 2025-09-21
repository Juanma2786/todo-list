const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = [];

// Cargar desde localStorage
function loadTodos() {
    const stored = localStorage.getItem('todos');
    if (stored) {
        todos = JSON.parse(stored);
    }
}

// Guardar en localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Renderizar lista
function renderTodos() {
    list.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';
        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => toggleComplete(index));

        const btn = document.createElement('button');
        btn.textContent = 'X';
        btn.addEventListener('click', () => removeTodo(index));

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });
}

// Agregar tarea
form.addEventListener('submit', (e) => {
    e.preventDefault();
    todos.push({ text: input.value, completed: false });
    input.value = '';
    saveTodos();
    renderTodos();
});

// Marcar completado
function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

// Borrar tarea
function removeTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

// Inicializar
loadTodos();
renderTodos();
