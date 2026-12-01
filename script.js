const form=document.getElementById("taskForm");
const input=document.getElementById("taskInput");
const list=document.getElementById("taskList");
const emptyMessage=document.getElementById("emptyMessage");
let tasks=JSON.parse(localStorage.getItem("todoTasks"))||[];
function saveTasks(){localStorage.setItem("todoTasks",JSON.stringify(tasks));}
function renderTasks(){
 list.innerHTML="";
 emptyMessage.style.display=tasks.length?"none":"block";
 tasks.forEach((task,index)=>{
  const item=document.createElement("li");
  if(task.completed)item.classList.add("done");
  const checkbox=document.createElement("input");
  checkbox.type="checkbox";checkbox.checked=task.completed;checkbox.setAttribute("aria-label","Mark task complete");
  checkbox.addEventListener("change",()=>{tasks[index].completed=checkbox.checked;saveTasks();renderTasks();});
  const text=document.createElement("span");text.textContent=task.text;
  const del=document.createElement("button");del.textContent="Delete";del.className="delete";
  del.addEventListener("click",()=>{tasks.splice(index,1);saveTasks();renderTasks();});
  item.append(checkbox,text,del);list.appendChild(item);
 });
}
form.addEventListener("submit",event=>{event.preventDefault();const taskText=input.value.trim();if(!taskText)return;tasks.push({text:taskText,completed:false});saveTasks();renderTasks();input.value="";input.focus();});
renderTasks();