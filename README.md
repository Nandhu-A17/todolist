# todolist
# Ex03 To-Do List using JavaScript
## Date:09-12-26

## AIM
To create a To-do Application with all features using JavaScript.

## ALGORITHM
### STEP 1
Build the HTML structure (index.html).

### STEP 2
Style the App (style.css).

### STEP 3
Plan the features the To-Do App should have.

### STEP 4
Create a To-do application using Javascript.

### STEP 5
Add functionalities.

### STEP 6
Test the App.

### STEP 7
Open the HTML file in a browser to check layout and functionality.

### STEP 8
Fix styling issues and refine content placement.

### STEP 9
Deploy the website.

### STEP 10
Upload to GitHub Pages for free hosting.

## PROGRAM

## index.html
```

<!DOCTYPE html>
<html>
<head>
    <title>Todo Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>My Todo List</h1>

        <input type="text" id="task" placeholder="Enter your task">
        <button onclick="addTask()">Add Task</button>

        <ul id="list"></ul>
    </div>

    <script src="script.js"></script>
</body>
</html>
```
## style.css
```

body {
    font-family: Arial;
    background-color: lightblue;
    text-align: center;
}

.container {
    background: white;
    width: 400px;
    margin: 80px auto;
    padding: 20px;
    border-radius: 10px;
}

input {
    padding: 10px;
    width: 200px;
}

button {
    padding: 10px;
    margin: 5px;
    background: blue;
    color: white;
    border: none;
    cursor: pointer;
}

li {
    margin: 10px;
    text-align: left;
}

.completed {
    text-decoration: line-through;
    color: gray;
}
```
## script.js
```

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
```

## OUTPUT
![alt text](todo.png)

## RESULT
The program for creating To-do list using JavaScript is executed successfully.