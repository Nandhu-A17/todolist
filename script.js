
function addTask() {
    let task = document.getElementById("task").value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = task;

    let done = document.createElement("button");
    done.innerHTML = "Done";
    done.onclick = function() {
        li.classList.toggle("completed");
    };

    let edit = document.createElement("button");
    edit.innerHTML = "Edit";
    edit.onclick = function() {
        let newTask = prompt("Edit task", task);
        if (newTask !== null && newTask.trim() !== "") {
            task = newTask;
            text.innerHTML = task;
        }
    };

    let del = document.createElement("button");
    del.innerHTML = "Delete";
    del.onclick = function() {
        li.remove();
    };

    let text = document.createElement("span");
    text.innerHTML = task;

    li.innerHTML = "";
    li.appendChild(text);
    li.appendChild(done);
    li.appendChild(edit);
    li.appendChild(del);

    document.getElementById("list").appendChild(li);
    document.getElementById("task").value = "";
}
