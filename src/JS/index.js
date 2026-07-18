const inputTask  =document.getElementById("textInput");
const inputPriority  =document.getElementById("priority");
const divTaskAdd  =document.getElementById("divTaskAdd");

let taskInText ;
let taskInPriority;
let data = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();


function saveData() {
    localStorage.setItem("tasks", JSON.stringify(data));
}

inputTask.addEventListener("input", (e) => {
    taskInText =e.target.value
  
});
inputPriority.addEventListener("input", (e) => {
    taskInPriority =e.target.value 
  
});
document.getElementById("BuSubmit").addEventListener("click",()=>{

   addTasks();
  
});
divTaskAdd.addEventListener("click", (e) => {
  const donBtn = e.target.closest(".don-btn");

  if (donBtn) {
    const index = donBtn.dataset.index;

    data[index].done = !data[index].done;
    saveData();
    renderTasks();
  }
  const deleteBtn = e.target.closest(".delete-btn");

    if (deleteBtn) {

        const index = deleteBtn.dataset.index;

        data.splice(index, 1);
         saveData();
        renderTasks();
    }
});

function renderTasks() {
  let cartona = "";

  for (let i = 0; i < data.length; i++) {

    cartona += `
      <div class="bg-white rounded-xl p-5 mt-8 shadow-md hover:shadow-lg transition">

        <h2 class="task-name text-xl font-semibold ${
          data[i].done
            ? "line-through text-gray-400"
            : "text-gray-800"
        }">
          ${data[i].name}
        </h2>

        <div class="flex justify-between items-center mt-5">

          <div>
            <span class="text-gray-600">Priority:</span>

            <span class="ml-2  text-gray-400 px-3 py-1 rounded-full text-sm font-semibold">
              ${data[i].priority}
            </span>
          </div>

          <button class="delete-btn text-gray-500 hover:text-red-600 transition cursor-pointer">
           
            <i class="fa-solid fa-trash text-lg"></i>
          </button>

        </div>

        <button
          data-index="${i}"
          class="don-btn w-[20%] text-sm mt-2 text-white p-1 rounded-lg transition duration-300 cursor-pointer ${
            data[i].done
              ? "bg-red-500 hover:bg-red-600"
              : "bg-blue-600 hover:bg-blue-700"
          }">

          ${data[i].done ? "Completed" : "Pending"}

        </button>

      </div>
    `;
  }

  divTaskAdd.innerHTML = cartona;
}
function addTasks() {

    const newTask = {
        name: taskInText,
        priority: taskInPriority,
        done: false
    };

    data.push(newTask);

    saveData();
    renderTasks();
    clearData();
}
function clearData(){
    inputPriority.value="" ;
    inputTask.value="" ;
    taskInText="";
    taskInPriority="";
    inputTask.focus();
}
