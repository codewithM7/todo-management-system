async function loadTodos() {

  const response = await fetch("/todos");
  const todos = await response.json();

  console.log(todos);

}

// Select DOM elements
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyMsg = document.getElementById("empty-msg");

// Function to handle the visibility of the empty message
function updateEmptyMessage() {
  if (todoList.children.length === 0) {
    emptyMsg.classList.remove("hidden");
  } else {
    emptyMsg.classList.add("hidden");
  }
}

// Event listener for adding a new task
todoForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // Prevent page reload

  const taskText = todoInput.value.trim();
  if (taskText === "") return;

  const response = await fetch("/todo", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: taskText,
        completed: false,
        userEmail: "dilsad@gmail.com"
    })
});

const message = await response.text();
alert(message);

todoInput.value = "";
loadTodos();

// Create list item container
const li = document.createElement("li");
  li.className =
    "flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl transition-all duration-500 ease-in-out hover:bg-indigo-50/30 group";

  // Create task text wrapper
  const textSpan = document.createElement("span");
  textSpan.textContent = taskText;
  textSpan.className =
    "text-slate-700 font-medium flex-1 transition-all duration-300 select-none mr-4";

  // Create action buttons container
  const actionsDiv = document.createElement("div");
  actionsDiv.className = "flex items-center gap-2";

  // Complete button (Hollow Circle)
  const completeBtn = document.createElement("button");
  completeBtn.className =
    "w-6 h-6 flex items-center justify-center rounded-full border-2 border-indigo-600 bg-transparent transition-all duration-300 hover:bg-indigo-50 active:scale-90 shadow-sm cursor-pointer";
  completeBtn.innerHTML =
    '<i class="fa-solid fa-check text-white text-[10px] opacity-0 transition-opacity duration-300"></i>';

  // Delete button (Trash)
  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="fa-solid fa-trash-can text-rose-500"></i>';
  deleteBtn.className =
    "w-8 h-8 flex items-center justify-center bg-white border border-slate-200 rounded-lg hover:bg-rose-50 hover:border-rose-200 transition active:scale-90 shadow-sm";

  // Assemble elements
  actionsDiv.appendChild(completeBtn);
  actionsDiv.appendChild(deleteBtn);
  li.appendChild(textSpan);
  li.appendChild(actionsDiv);
  todoList.appendChild(li);

  // Clear input field and update empty state
  todoInput.value = "";
  updateEmptyMessage();

  // Complete task animation and auto-disappear logic
  const handleComplete = () => {
    // 1. Fill circle with indigo theme and show white checkmark
    completeBtn.classList.remove("bg-transparent", "hover:bg-indigo-50");
    completeBtn.classList.add("bg-indigo-600");
    completeBtn.querySelector("i").classList.remove("opacity-0");
    completeBtn.querySelector("i").classList.add("opacity-100");

    // 2. Strike through the text and fade it
    textSpan.classList.add("line-through", "text-slate-400");

    // 3. Smoothly fade out and remove the element after 800ms
    setTimeout(() => {
      li.classList.add("opacity-0", "scale-95", "-translate-y-2");

      // Wait for fade-out animation to finish before removing from DOM
      setTimeout(() => {
        li.remove();
        updateEmptyMessage();
      }, 400);
    }, 800); // 800ms tak user ko completed state dikhegi
  };

  // Trigger complete on circle click
  completeBtn.addEventListener("click", handleComplete);

  // Direct delete button logic
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateEmptyMessage();
  });
});

loadTodos();