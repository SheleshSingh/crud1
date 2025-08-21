let container = document.querySelector(".todoContainer");
let inputValue = document.querySelector("#inputValue");
let addBtn = document.querySelector(".addBtn");

const API = "https://68a45ecec123272fb9b26baa.mockapi.io/api";

addBtn.addEventListener("click", createTodo);

async function fetchData() {
  const res = await fetch(API);
  const data = await res.json();

  container.innerHTML = "";
  data.map((item) => {
    const { name, id } = item;
    let div = document.createElement("div");
    div.className = "todo";
    div.innerHTML = `
      <div>
      <h2 class="nameText">${name}</h2>
      <input type="text" value="${name}" placeholder="Enter your task" id="editValue" />
      <button class="editBtn">Edit</button>
      <button class="saveBtn">Save</button>
      <button class="deleteBtn">Delete</button>
      </div>
      `;
    let delBtn = div.querySelector(".deleteBtn");
    let saveBtn = div.querySelector(".saveBtn");
    let editBtn = div.querySelector(".editBtn");
    let editValue = div.querySelector("#editValue");
    let nameText = div.querySelector(".nameText");

    saveBtn.addEventListener("click", function () {
      let editInputValue = editValue.value;
      updateTodo(id, editInputValue);
    });
    editBtn.addEventListener("click", function () {
      saveBtn.style.display = "inline";
      editBtn.style.display = "none";
      editValue.style.display = "block";
      nameText.style.display = "none";
    });

    delBtn.addEventListener("click", function () {
      handleDelete(id);
    });

    container.append(div);
  });
}

async function createTodo() {
  let value = inputValue.value;
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: value }),
  });
  if (res.status === 201) {
    fetchData();
    inputValue.value = "";
  }
}

async function handleDelete(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
  if (res.status === 200) {
    fetchData();
  }
}

async function updateTodo(id, editInputValue) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: editInputValue }),
  });

  if (res.status === 200) {
    fetchData();
  }
}

fetchData();
