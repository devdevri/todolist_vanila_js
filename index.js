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

    const spanWrapper = document.createElement("span");
    spanWrapper.className = "list-wrapper";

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

    const allBtnSvg = (tag) =>
      document.createElementNS("http://www.w3.org/2000/svg", tag);

    // button edit
    const buttonUpdate = document.createElement("button");
    buttonUpdate.type = "button";
    buttonUpdate.className = "btn-update";
    buttonUpdate.dataset.id = item.id;
    buttonUpdate.textContent = "edit";

    const svgBtnUpadate = allBtnSvg("svg");
    svgBtnUpadate.classList.add("svg-btn-update");
    svgBtnUpadate.setAttribute("viewBox", "0 0 512 512");

    const btnUpdatePath = allBtnSvg("path");
    btnUpdatePath.setAttribute(
      "d",
      "M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z",
    );

    svgBtnUpadate.appendChild(btnUpdatePath);
    buttonUpdate.appendChild(svgBtnUpadate);

    // button delete
    const buttonDelete = document.createElement("button");
    buttonDelete.type = "button";
    buttonDelete.className = "btn-delete";
    buttonDelete.dataset.id = item.id;

    const btnspan = document.createElement("span");
    btnspan.className = "button__text";
    btnspan.textContent = "Delete";

    const btnspans = document.createElement("span");
    btnspans.className = "button__icon";

    const btnSvg = allBtnSvg("svg");
    btnSvg.classList.add("svg");
    btnSvg.setAttribute("width", "512");
    btnSvg.setAttribute("height", "512");
    btnSvg.setAttribute("viewBox", "0 0 512 512");

    const title = allBtnSvg("title");

    const btnDeletePathOne = allBtnSvg("path");
    btnDeletePathOne.setAttribute(
      "d",
      "M112,112l20,320c.95,18.49,14.4,32,32,32H348c17.67,0,30.87-13.51,32-32l20-320",
    );
    btnDeletePathOne.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );

    const btnDeletePathTwo = allBtnSvg("path");
    btnDeletePathTwo.setAttribute(
      "d",
      "M192,112V72h0a23.93,23.93,0,0,1,24-24h80a23.93,23.93,0,0,1,24,24h0v40",
    );
    btnDeletePathTwo.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );

    const lineOne = allBtnSvg("line");
    lineOne.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );
    lineOne.setAttribute("x1", "256");
    lineOne.setAttribute("x2", "256");
    lineOne.setAttribute("y1", "176");
    lineOne.setAttribute("y2", "400");

    const lineTwo = allBtnSvg("line");
    lineTwo.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );
    lineTwo.setAttribute("x1", "184");
    lineTwo.setAttribute("x2", "192");
    lineTwo.setAttribute("y1", "176");
    lineTwo.setAttribute("y2", "400");

    const lineThree = allBtnSvg("line");
    lineThree.setAttribute(
      "style",
      "fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:32px",
    );
    lineThree.setAttribute("x1", "328");
    lineThree.setAttribute("x2", "320");
    lineThree.setAttribute("y1", "176");
    lineThree.setAttribute("y2", "400");

    btnSvg.append(
      title,
      btnDeletePathOne,
      lineOne,
      btnDeletePathTwo,
      lineTwo,
      lineThree,
    );
    btnspans.append(btnSvg);
    buttonDelete.append(btnspan, btnspans);
    spanWrapper.append(buttonDelete, buttonUpdate);

    // TAMBAHKAN KEDALAM TAG MASING-MASING
    li.append(input, label, spanWrapper);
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
  const btnUpdate = e.target.closest(".btn-update");
  const btnDelete = e.target.closest(".btn-delete");
  if (btnDelete) {
    e.preventDefault();
    if (idUpdate !== null) return;
    const btnId = e.target.dataset.id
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
    const btnUpdateId = e.target.dataset.id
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
