const lists = document.querySelectorAll(".list");
const cards = document.querySelectorAll(".card");

lists.forEach((list) => {
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("dragover", dragOver);
  list.addEventListener("drop", dragDrop);
});

cards.forEach((card) => {
  card.addEventListener("dragstart", dragStart);
  // card.addEventListener("dragend", dragEnd);
});

function dragEnter(e) {
  e.target.classList.add("over");
}

function dragStart(e) {
  const draggedElement = e.target;
  e.dataTransfer.setData("text/plain", draggedElement.id);
}

function dragOver(e) {
  e.preventDefault();
}

function dragDrop(e) {
  const droppedElementId = e.dataTransfer.getData("text/plain");
  const droppedElement = document.getElementById(droppedElementId);
  const card = this.querySelector(".cards");
  card.appendChild(droppedElement);
  e.target.classList.remove("over");
}

function dragLeave(e) {
  e.target.classList.remove("over");
}
