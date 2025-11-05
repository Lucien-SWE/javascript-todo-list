const taskInput = document.querySelector(".task-input");
const mainList = document.querySelector(".main-list");

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter" && taskInput.value.trim() !== "") {
        const li = document.createElement("li");
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "\u{1F5D1}";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const readonlyInput = document.createElement("input");
        readonlyInput.type = "text";
        readonlyInput.value = taskInput.value;
        readonlyInput.readOnly = true;

        checkbox.addEventListener("change", function () {
            if (checkbox.checked) {
                readonlyInput.style.textDecoration = "line-through";
                readonlyInput.style.color = "grey";
            }
            else {
                readonlyInput.style.textDecoration = "none";
            }
        });

        removeBtn.addEventListener("click", () => {
            li.remove();
        })

        li.appendChild(checkbox);
        li.appendChild(readonlyInput);
        li.appendChild(removeBtn);
        mainList.appendChild(li);

        taskInput.value = "";
    }


});

