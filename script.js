
// Load tasks on page load
window.onload = function () {
    loadTasks();
};

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;
    let date = document.getElementById("taskDate").value;

    if (task === "") {
        alert("Enter a task!");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({
    text: task,
    date: date,
    completed: false
});

    localStorage.setItem("tasks", JSON.stringify(tasks));
   

    input.value = "";
    loadTasks();
}

function loadTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
       li.textContent = task.text;
       if (task.completed) {
    li.style.textDecoration = "line-through";
}
       let colors = ["#ff9a9e", "#a18cd1", "#fbc2eb", "#fad0c4", "#84fab0"];
li.style.background = colors[Math.floor(Math.random() * colors.length)];
       let edit = document.createElement("button");
edit.textContent = "✏️";
edit.onclick = function () {
    let newTask = prompt("Edit task:", task.text);

    if (newTask !== null && newTask !== "") {
        task.text = newTask;

        localStorage.setItem("tasks", JSON.stringify(tasks));
    
        loadTasks();
    }
};
li.appendChild(edit);


        // 👇 CLICK ON TASK (complete toggle)
        li.onclick = function () {
    task.completed = !task.completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
    checkGoal();
};

        // 👇 DELETE BUTTON
        let btn = document.createElement("button");
btn.textContent = "❌";

btn.onclick = function (e) {
    e.stopPropagation();   // 👈 IMPORTANT FIX
    deleteTask(index);
};

li.appendChild(btn);
list.appendChild(li);

    
}); 
updateProgress();
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();

   
}
// Timer Code
let time = 1500;
let interval;

function startTimer() {
    clearInterval(interval); // avoid multiple timers

    interval = setInterval(function () {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerText =
            minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

        time--;

        if (time < 0) {
            clearInterval(interval);
            alert("Time's up!");
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(interval);
    time = 1500;
    document.getElementById("timer").innerText = "25:00";
}
function updateProgress() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;
    let pending = total - completed;

    document.getElementById("progress").innerText =
        "Completed: " + completed + " / " + total;

    document.getElementById("totalTasks").innerText =
        "Total Tasks: " + total;

    document.getElementById("pendingTasks").innerText =
        "Pending: " + pending;

    let percent = total === 0 ? 0 : (completed / total) * 100;

    document.getElementById("progressBar").style.width =
        percent + "%";
}
function setGoal() {
    let goal = document.getElementById("goalInput").value;

    document.getElementById("goalStatus").innerText =
        "Goal: " + goal + " tasks";
}
function checkGoal() {
    let goalText = document.getElementById("goalStatus").innerText;

    if (goalText === "") return;

    let goal = parseInt(goalText.match(/\d+/));
   let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let completed = tasks.filter(t => t.completed).length;

    if (completed === goal) {
        alert("🎉 Goal Completed! Great Job!");
        celebrate();
    }
}
function setTime() {
    let minutes = document.getElementById("timeInput").value;

    time = minutes * 60;

    document.getElementById("timer").innerText =
        minutes + ":00";
}
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
function celebrate() {
    confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.6 }
    });
}
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});
