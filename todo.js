let pending =
JSON.parse(localStorage.getItem("pending")) || [];

let completed =
JSON.parse(localStorage.getItem("completed")) || [];

function saveData(){

localStorage.setItem(
"pending",
JSON.stringify(pending)
);

localStorage.setItem(
"completed",
JSON.stringify(completed)
);
}

function currentTime(){

return new Date().toLocaleString();
}

function addTask(){

const input =
document.getElementById("taskInput");

const task =
input.value.trim();

if(task === "") return;

pending.push({
text:task,
created:currentTime()
});

input.value="";

saveData();

render();
}

function render(){

const pendingList =
document.getElementById("pendingList");

const completedList =
document.getElementById("completedList");

pendingList.innerHTML="";
completedList.innerHTML="";

pending.forEach((task,index)=>{

const li =
document.createElement("li");

li.innerHTML=
`
<div class="task-header">
${task.text}
</div>

<div class="time">
Added: ${task.created}
</div>

<div class="actions">

<button
class="complete"
onclick="completeTask(${index})">
Done
</button>

<button
class="edit"
onclick="editTask(${index})">
Edit
</button>

<button
class="delete"
onclick="deleteTask(${index})">
Delete
</button>

</div>
`;

pendingList.appendChild(li);

});

completed.forEach((task,index)=>{

const li =
document.createElement("li");

li.innerHTML=
`
<div class="task-header">
✔ ${task.text}
</div>

<div class="time">
Completed: ${task.completed}
</div>

<div class="actions">

<button
class="delete"
onclick="deleteCompleted(${index})">
Delete
</button>

</div>
`;

completedList.appendChild(li);

});

}

function completeTask(index){

let task = pending[index];

completed.push({
text:task.text,
completed:currentTime()
});

pending.splice(index,1);

saveData();

render();
}

function editTask(index){

let newTask =
prompt(
"Edit Task",
pending[index].text
);

if(newTask){

pending[index].text =
newTask;

saveData();

render();
}
}

function deleteTask(index){

pending.splice(index,1);

saveData();

render();
}

function deleteCompleted(index){

completed.splice(index,1);

saveData();

render();
}

function searchTasks(){

let filter =
document
.getElementById("search")
.value
.toLowerCase();

let items =
document.querySelectorAll("li");

items.forEach(item=>{

item.style.display =
item.innerText
.toLowerCase()
.includes(filter)
? ""
: "none";

});
}

render();