// Javascript Working of a To Do App
let tasks = [];

// Storage
document.addEventListener('DOMContentLoaded', ()=> {
  const storedTasks = JSON.parse(localStorage.getItem('tasks'))
  
  if(storedTasks){
    storedTasks.forEach((task)=> tasks.push(task));
    updateTasksList();
    updateStats();
  }
})

const saveTasks = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

const addTask = () => {
 const taskInput = document.getElementById('taskInput');
 const text = taskInput.value.trim();
 
 if (text) {
   tasks.push({ text: text, completed: false });
   taskInput.value = '';
   updateTasksList();
   updateStats();
   saveTasks();
 }
};

// Toggle the task
const toggleTaskComplete = (index) => {
  tasks[index].completed = !tasks[index].completed;
  updateTasksList();
  updateStats();
  saveTasks();
}

// Delete the task
const deleteTask = (index) => {
  tasks.splice(index, 1);
  updateTasksList();
  updateStats();
  saveTasks();
}

// Edit task
const  editTask = (index) => {
  const taskInput = document.getElementById('taskInput');
  taskInput.value = tasks[index].text;
  
  tasks.splice(index, 1);
  updateTasksList();
  updateStats();
  saveTasks();
}

// Stats Box
const updateStats = () => {
  const completeTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks === 0 ? 0 : (completeTasks / totalTasks)*100;
  const progressBar = document.getElementById('progress');
  
  progressBar.style.width = `${progress}%`;
  
  document.getElementById('numbers').innerText = `${completeTasks} / ${totalTasks}`
  
  if(tasks.length && completeTasks === totalTasks){
    blastConfetti();
  }
}


// Update task
const updateTasksList = () => {
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';
  
  tasks.forEach((task, index) => {
    const listItem = document.createElement('li')
    
    listItem.innerHTML = `
    <div class="taskItems">
      <div class="task ${task.completed ? 'completed' : ""}">
        <input type="checkbox" ${task.completed ? 'checked' : ""}/>
        <p>${task.text}</p>
      </div>
      <div class="icons">
        <i class="fa-solid fa-pen-to-square" onclick="editTask(${index})"></i>
        <i class="fa-solid fa-trash" onclick="deleteTask(${index})"></i>
      </div>
    </div>
    `;
    
    const checkbox = listItem.querySelector('input');
    checkbox.addEventListener('change', () => toggleTaskComplete(index));
    taskList.append(listItem);
  });
};

document.getElementById('newTask').addEventListener('click', function(e) {
  e.preventDefault();
  addTask();
});

// To blast confetti at the end
const blastConfetti = ()=> {
  const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}