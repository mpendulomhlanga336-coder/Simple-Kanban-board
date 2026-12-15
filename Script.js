const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

for (const card of cards) {
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
}
for (const list of lists) {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
}
function dragStart(e) {
  //allows the drop location to be set to the card being dragged
  e.dataTransfer.setData("text/plain", this.id);
}
function dragEnd(e) {
  console.log("drag end");
}
function dragOver(e) {
  //prevents the default behavior of the browser which is to not allow dropping
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
  this.classList.add("drag-over");
}
function dragLeave(e) {
  this.classList.remove("drag-over");
}
function dragDrop(e) {
  const id = e.dataTransfer.getData("text/plain");
  const card = document.getElementById(id);
  this.appendChild(card);
  this.classList.remove("drag-over");
}
