const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');


document.addEventListener('DOMContentLoaded', loadTasks);


addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  createTaskElement(task);
  saveTask(task);

  taskInput.value = '';
}

function createTaskElement(task) {
  const li = document.createElement('li');
  li.setAttribute('data-id', task.id);
  li.className = task.completed ? 'completed' : '';

  li.innerHTML = `
    <span>${task.text}</span>
    <div>
      <button class="delete-btn">✖</button>
    </div>
  `;


  li.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) return;
    li.classList.toggle('completed');
    toggleTask(task.id);
  });

  li.querySelector('.delete-btn').addEventListener('click', () => {
    li.remove();
    deleteTask(task.id);
  });

  taskList.appendChild(li);
}


function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}


function getTasks() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}


function loadTasks() {
  const tasks = getTasks();
  tasks.forEach(task => createTaskElement(task));
}


function toggleTask(id) {
  const tasks = getTasks();
  const updated = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  localStorage.setItem('tasks', JSON.stringify(updated));
}


function deleteTask(id) {
  const tasks = getTasks();
  const filtered = tasks.filter(t => t.id !== id);
  localStorage.setItem('tasks', JSON.stringify(filtered));
}
