const taskInput=document.getElementById("task-input");
const taskList=document.getElementById("task-list");
const inputBtn = document.getElementById("input-btn");
document.getElementById("input-btn").addEventListener("click", addTask);


function addTask(){

    const task=taskInput.value.trim()
     if(!task){

        alert("Please enter the task")
        return

    }


const li=document.createElement("li");

li.innerHTML=`

<label>

<input type="checkbox" />

<span>${task}</span>

</label>

<span class="edit-btn">Edit</span>
<span class="delete-btn">Delete</span>

`

taskList.appendChild(li);
taskInput.value=""



const checkbox=li.querySelector("input")
const editBtn=li.querySelector(".edit-btn")
const deleteBtn=li.querySelector(".delete-btn")
const taskSpan=li.querySelector("span")

checkbox.addEventListener("click",()=>{

    li.classList.toggle("completed",checkbox.checked)


})

editBtn.addEventListener("click",()=>{

    const update=prompt("Edit",taskSpan.textContent)

    if(update!==null){

        taskSpan.textContent=update;
        li.classList.remove("completed")}
})

deleteBtn.addEventListener("click",()=>{
    li.remove();
})
}