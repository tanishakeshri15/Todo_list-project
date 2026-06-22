//function to add a task
function addTask()
{
    let input = document.getElementById("taskInput"); //gets input box from HTML
    let task = input.value; //task entered in the input box is stored in task
    if(task=="")
    {
        alert("Please enter a task");
        return;
    }
    //creating list of items
    let li = document.createElement("li");//creating a lsit to store the tasks
    li.textContent = task;//storing each task in the list formed

//to mark the task as completed on clicking
li.onclick = function()
{
    li.style.textDecoration = "line-through";
};

//creating delete button
let deleteBtn = document.createElement("button");//creating a new button
deleteBtn.textContent = "Delete";//naming the new button as Delete

//delete tasks on clicking delete button
deleteBtn.onlick = function ()
{
     li.remove();
};
li.appendChild(deleteBtn);//puts delete button beside each task
document.getElementById("taskList").appendChild(li);//adds new tasks to the list
input.value = "";//putting input value as empty to add new tasks

};
//to add tasks on pressing enter key
document.getElementById("taskInput").addEventListener("keypress" , function(e)
{
    if(e.key==="Enter")
    {
        addTask();
    }
});