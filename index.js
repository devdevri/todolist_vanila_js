const formTodo = document.getElementById("formTodo");
const list = document.getElementById("list");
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
  list.textContent = "";
  daftarTugas.forEach((item) => {
    const fragment = document.createDocumentFragment();

    const li = document.createElement("li");
    li.className = "checkbox-container";

    //Mulai-checkBox
    const input = document.createElement("input");
    input.dataset.id = item.id;
    input.type = "checkbox";
    input.className = "task-checkbox";
    input.id = `task-check-${item.id}`;
    input.checked = item.selesai;

    const label = document.createElement("label");
    label.setAttribute("for", `task-check-${item.id}`);
    label.className = "checkbox-label";

    const checkBox = document.createElement("div"); // -->div
    checkBox.className = "checkbox-box";

    const checkboxFill = document.createElement("div"); // --div
    checkboxFill.className = "checkbox-fill";

    const checkMark = document.createElement("div"); // --> div
    checkMark.className = "checkmark";

    // start-svg
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.classList.add("check-icon");
    svg.setAttribute("viewBox", "0 0 24 24");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z",
    );

    svg.appendChild(path);
    // end-svg

    checkMark.appendChild(svg);

    const successRipple = document.createElement("div");
    successRipple.className = "success-ripple";

    const span = document.createElement("span");
    span.textContent = item.nama;
    span.className = "checkbox-text";

    checkBox.append(checkboxFill, checkMark, successRipple);
    label.append(checkBox, span);
    //Selesai-checkBox

    // button
    const buttonUpdate = document.createElement("button");
    buttonUpdate.type = "button";
    buttonUpdate.className = "update";
    buttonUpdate.dataset.id = item.id;
    buttonUpdate.textContent = "edit";

    const buttonDelete = document.createElement("button");
    buttonDelete.type = "button";
    buttonDelete.className = "btn-delete";
    buttonDelete.dataset.id = item.id;
    buttonDelete.textContent = "hapus";

    const btnspan = document.createElement("span");
    btnspan.className = "button__text";
    btnspan.textContent = "Delete";

    const btnspans = document.createElement("span");
    btnspans.className = "button__icon";

    const allBtnDeleteSvg = (tag) =>
      document.createElementNS("http://www.w3.org/2000/svg", tag);

    const btnSvg = allBtnDeleteSvg("svg");
    btnSvg.classList.add("svg");
    btnSvg.setAttribute("width", "512");
    btnSvg.setAttribute("height", "512");
    btnSvg.setAttribute("viewBox", "0 0 512 512");

    const title = allBtnDeleteSvg("title");

    const btnDeletePath = allBtnDeleteSvg("path");
    btnDeletePath.setAttribute(
      "d",
      "M112,112l20,320c.95,18.49,14.4,32,32,32H348c17.67,0,30.87-13.51,32-32l20-320",
    );
    btnDeletePath.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );

    const lineOne = allBtnDeleteSvg("line");
    lineOne.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );
    lineOne.setAttribute("x1", "256");
    lineOne.setAttribute("x2", "256");
    lineOne.setAttribute("y1", "176");
    lineOne.setAttribute("y2", "400");

    const lineTwo = allBtnDeleteSvg("line");
    lineTwo.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );
    lineTwo.setAttribute("x1", "184");
    lineTwo.setAttribute("x2", "192");
    lineTwo.setAttribute("y1", "176");
    lineTwo.setAttribute("y2", "400");

    const lineThree = allBtnDeleteSvg("line");
    lineThree.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );
    lineThree.setAttribute("x1", "328");
    lineThree.setAttribute("x2", "320");
    lineThree.setAttribute("y1", "176");
    lineThree.setAttribute("y2", "400");

    // TAMBAHKAN KEDALAM TAG MASING-MASING

    li.append(input, label, " ", buttonUpdate, " ", buttonDelete);

    fragment.appendChild(li);
    list.appendChild(fragment);
  });
}

list.addEventListener("change", function (e) {
  if (e.target.classList.contains("task-checkbox")) {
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
  const btnDelete = e.target.classList.contains("btn-delete");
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
