document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

let tasks=[];

addBtn.addEventListener('click',()=>{
    const tasktest= todoInput.value.trim();
    if(tasktest==="") return;

    const newTask={
        id: Date.now(),
        text: tasktest,
        completed: false
    }
    tasks.push(newTask); 
    saveTasks();
    todoInput.value="";         // clear input box
    console.log(tasks);
})
function renderTask(task){
    console.log(task);
}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

})