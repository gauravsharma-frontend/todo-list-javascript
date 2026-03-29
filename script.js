// select dom Elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// try to load saved todos from localStorage (if any)
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    // save current todos array to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

// create a dom node for a todo object and append it to the list
function createTodoNode(todo, index) {

    const li = document.createElement('li');

    // checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;

    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';

    // apply strike-through if already completed
    textSpan.style.textDecoration = todo.completed ? "line-through" : "";

    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;

        // visual feedback
        textSpan.style.textDecoration = checkbox.checked ? "line-through" : "";

        saveTodos();
    });

    // double-click to edit
    textSpan.addEventListener("dblclick", () => {
        const newText = prompt("Edit todo:", todo.text);

        if (newText !== null && newText.trim() !== "") {
            todo.text = newText.trim();
            textSpan.textContent = todo.text;
            saveTodos();
        }
    });

    // delete todo button
    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete";

    delBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);

    return li;
}

// render the whole todo list
function render() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });
}

function addTodo() {

    const text = input.value.trim();

    if (!text) return;

    // ✅ FIXED OBJECT SYNTAX
    todos.push({
        text: text,
        completed: false
    });
 
    input.value = '';
    render();
    saveTodos();
}

addBtn.addEventListener('click', addTodo);

// Enter key support
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// initial render
render();