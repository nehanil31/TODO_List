document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.getElementById("addBtn");
    const newTaskInput = document.getElementById("newTask");
    const todoContainer = document.getElementById("todoContainer");

    function createTask(text) {
        const todo = document.createElement("div");
        todo.classList.add("todo");

        const input = document.createElement("input");
        input.type = "text";
        input.value = text;
        input.classList.add("todo_value");
        input.setAttribute("readonly", true);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("todo_checkbox");

        const delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.style.marginLeft = "10px";

        delBtn.addEventListener("click", () => todo.remove());
        checkbox.addEventListener("change", () => {
            todo.classList.toggle("completed");
        });

        todo.appendChild(input);
        todo.appendChild(checkbox);
        todo.appendChild(delBtn);

        todoContainer.appendChild(todo);
    }

    addBtn.addEventListener("click", () => {
        const taskText = newTaskInput.value.trim();
        if (taskText) {
            createTask(taskText);
            newTaskInput.value = "";
        }
    });

    newTaskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addBtn.click();
    });
});
