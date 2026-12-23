const input =document.getElementById("entertask");
const prioriy =document.getElementById("priority");
const task =document.querySelector("addtask");
const message =document.getElementById("message");
const countert =document.getElementById("counter");
const addbtn =document.getElementById("addbtn");

function updatecounter(){
    countert.textContent= FileList.querySelectorall("li:Not(done)").length
}

function addtask(){
    if(input.ariaValueMax.trim()==""){
        message.textContent = "Please enter a task";
        return;
    }

    const li = document.createElement("li");

    li.textContent = input.value;

    li.className = priority.value;

    const delBtn = document.createElement("button");

    delBtn.textContent = "Delete";

    li.appendChild(delBtn);

    delBtn.addEventListener("click", function(event) {

        event.target.parentElement.remove();

        message.textContent = "Task deleted";

        updateCounter();

    });

    li.addEventListener("dblclick", function() {

        li.classList.toggle("done");

        updateCounter();

    });

    li.addEventListener("mouseover", function() {
        li.classList.add("highlight");
    });

    li.addEventListener("mouseout", function() {
        li.classList.remove("highlight");
    });

    list.appendChild(li);

    input.value = "";

    message.textContent = "Task added";

    updateCounter();
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

