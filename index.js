const formTodo = document.getElementById("formTodo");
const list = document.getElementById("list");
const pesan = document.getElementById("pesan");
const inputTodo = document.getElementById("inputTodo");
const information = document.getElementById("information");

let targetValue = "";
let daftarTugas = JSON.parse(localStorage.getItem("localBase")) || [];

function saveToStorage() {
  localStorage.setItem("localBase", JSON.stringify(daftarTugas));
}

function addTodo() {
  daftarTugas.push({
    id: String(Date.now()),
    nama: `${targetValue}`,
    selesai: false,
  });

  saveToStorage();
}

function viewTodo() {
  list.innerHTML = "";
  daftarTugas.forEach((item) => {
    const fragment = document.createDocumentFragment();
    const li = document.createElement("li");

    const input = document.createElement("input");
    input.dataset = item.id;
    input.type = "checkbox";
    input.className = "checkbox";

    const span = document.createElement("span");
    span.textContent = item.nama;
    span.className = "listTugas";

    const buttonUpdate = document.createElement("button");
    buttonUpdate.type = "button";
    buttonUpdate.className = "update";
    buttonUpdate.dataset.id = item.id;
    buttonUpdate.textContent = "edit";

    const buttonDelete = document.createElement("button");
    buttonDelete.type = "button"; 
    buttonDelete.className = "delete";
    buttonDelete.dataset.id = item.id;
    buttonDelete.textContent = "hapus";

    li.append(input, span, " "  , buttonUpdate, " " , buttonDelete);

    fragment.appendChild(li);
    list.appendChild(fragment);
  });
}

list.addEventListener("change", function (e) {
  if (e.target.classList.contains("checkbox")) {
    const idTugas = e.target.dataset.id;
    const searchProject = daftarTugas.find(
      (item) => String(item.id) === idTugas,
    );
    if (searchProject) {
      searchProject.selesai = e.target.checked;
      saveToStorage();
    }
  }
});

let idUpdate = null;
list.addEventListener("click", function (e) {
  const btnUpdate = e.target.classList.contains("update");
  const btnDelete = e.target.classList.contains("delete");
  if (btnDelete) {
    e.preventDefault();
    const btnId = e.target.dataset.id;
    const btnFindIndex = daftarTugas.findIndex(
      (item) => String(item.id) === btnId,
    );
    if (btnFindIndex !== -1) {
      daftarTugas.splice(btnFindIndex, 1);
      if (idUpdate === btnId) {
        idUpdate = null;
        inputTodo.value = "";
      }
      saveToStorage();
      viewTodo();
    }
  }
  if (btnUpdate) {
    e.preventDefault();
    const btnUpdateId = e.target.dataset.id;
    const findIndexUpdateBtn = daftarTugas.find(
      (item) => String(item.id) === btnUpdateId,
    );
    if (findIndexUpdateBtn) {
      inputTodo.value = findIndexUpdateBtn.nama;
      idUpdate = btnUpdateId;
    }
    saveToStorage();
  }
});

formTodo.addEventListener("submit", function (e) {
  e.preventDefault();
  targetValue = inputTodo.value.trim();

  if (targetValue === "") {
    information.textContent = "input tidak boleh kosong";
    setTimeout(() => {
      information.textContent = "";
    }, 2000);
    return;
  }

  if (idUpdate !== null) {
    const update = daftarTugas.find((item) => String(item.id) === idUpdate);
    if (update) update.nama = targetValue;
    saveToStorage();
    idUpdate = null;
  } else addTodo();

  inputTodo.value = "";
  viewTodo();
});

viewTodo();
