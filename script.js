// Загружаем задачи из localStorage
let tasks = [];
if (localStorage.getItem('tasks')) {
  tasks = JSON.parse(localStorage.getItem('tasks'));
}

const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');
const emptyText = document.getElementById('emptyText');
const themeBtn = document.getElementById('themeBtn');
const filterBtns = document.querySelectorAll('.filter');

let currentFilter = 'all';

// Проверяем сохраненную тему
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = 'Светлая тема';
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = '';
  let filtered = tasks;

  if (currentFilter === 'active') {
    filtered = tasks.filter(function(t) { return !t.done; });
  } else if (currentFilter === 'completed') {
    filtered = tasks.filter(function(t) { return t.done; });
  }

  emptyText.style.display = filtered.length === 0 ? 'block' : 'none';

  for (let i = 0; i < filtered.length; i++) {
    let task = filtered[i];
    let li = document.createElement('li');
    if (task.done) li.classList.add('done');

    let span = document.createElement('span');
    span.textContent = task.text;

    let actions = document.createElement('div');
    actions.className = 'actions';

    let btnCheck = document.createElement('button');
    btnCheck.textContent = task.done ? 'Вернуть' : 'Готово';
    btnCheck.onclick = function() { toggleTask(task.id); };

    let btnDel = document.createElement('button');
    btnDel.textContent = 'Удалить';
    btnDel.onclick = function() { deleteTask(task.id); };

    actions.appendChild(btnCheck);
    actions.appendChild(btnDel);
    li.appendChild(span);
    li.appendChild(actions);
    list.appendChild(li);
  }
}

function addTask() {
  let text = input.value.trim();
  if (text === '') return;

  let newTask = {
    id: Date.now(),
    text: text,
    done: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  input.value = '';
  input.focus();
}

function toggleTask(id) {
  let task = tasks.find(function(t) { return t.id === id; });
  if (task) {
    task.done = !task.done;
    saveTasks();
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(function(t) { return t.id !== id; });
  saveTasks();
  renderTasks();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {
    filterBtns.forEach(function(b) { b.classList.remove('active'); });
    this.classList.add('active');
    currentFilter = this.getAttribute('data-filter');
    renderTasks();
  });
});

themeBtn.addEventListener('click', function() {
  document.body.classList.toggle('dark');
  let isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? 'Светлая тема' : 'Темная тема';
});

renderTasks();