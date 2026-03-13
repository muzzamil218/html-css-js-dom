// types of selectors in js is classes
const draggable_list = document.getElementById('draggable-list');
const check = document.getElementById('check');
const richestPeople = [
  "Qureshi",
  "Bernard Arnault",
  "Jeff Bezos",
  "Larry Ellison",
  "Bill Gates",
  "Warren Buffett",
  "Larry Page",
  "Sergey Brin",
  "Mark Zuckerberg",
  "Steve Ballmer"
];
const listItems = [];
let dragStartIndex;
let currentOrder = [...richestPeople]; // Keep track of current order separately
createList();
function createList(){
    const shuffledPeople = [...richestPeople]
    .map(a=> ({value:a, sort:Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((a) => a.value);
    
    currentOrder = shuffledPeople; // Initialize currentOrder with shuffled list
    
    shuffledPeople.forEach((person, index) => {
const listItem = document.createElement("li");
listItem.setAttribute("data-index", index);
listItem.innerHTML = ` 
<span class="number">${index+1}</span>
<div class="draggable" draggable="true">
<p class = "person-name">${person}</p>
<i class="fa-solid fa-grip-lines"></i>
</div>
`;
listItems.push(listItem);
draggable_list.appendChild(listItem);
    });
addEventListner();
}

function dragStart(){
  dragStartIndex = +this.closest("li").getAttribute("data-index");
}

function dragEnter(){
  this.classList.add("over");
}

function dragLeave(){
  this.classList.remove("over");
}

function dragOver(e){
  e.preventDefault();
}

function dragDrop(){
  const dragEndIndex = +this.getAttribute("data-index");
  swapItems(dragStartIndex, dragEndIndex);
  this.classList.remove("over");
  // updateColors(); // Update colors after swap
}

function swapItems(fromIndex, toIndex){
  const itemOne = listItems[fromIndex].querySelector(".draggable");
  const itemTwo = listItems[toIndex].querySelector(".draggable");
  listItems[fromIndex].appendChild(itemTwo);
  listItems[toIndex].appendChild(itemOne);
  
  // Swap in currentOrder array (not in richestPeople)
  // [currentOrder[fromIndex], currentOrder[toIndex]] = [currentOrder[toIndex], currentOrder[fromIndex]];
}

function checkOrder(){
  const listItems = document.querySelectorAll("#draggable-list li");
  listItems.forEach((listItem, index) => {
    const personName = listItem.querySelector(".person-name").textContent.trim();
    if (personName === richestPeople[index]) {
      listItem.classList.add("right");
      listItem.classList.remove("wrong");
    } else {
      listItem.classList.add("wrong");
      listItem.classList.remove("right");
    }
  });
}

// function checkOrder(){
//   updateColors(); // Just call updateColors
// }

function addEventListner(){
  const draggables = document.querySelectorAll(".draggable");
  const dragListItems = document.querySelectorAll(".draggable-list li");
  draggables.forEach((draggable) => {
    draggable.addEventListener("dragstart", dragStart);
  });
  dragListItems.forEach((listItem) => {
    listItem.addEventListener("dragover", dragOver);
    listItem.addEventListener("drop", dragDrop);
    listItem.addEventListener("dragenter", dragEnter);
    listItem.addEventListener("dragleave", dragLeave);
  });
}
check.addEventListener("click", checkOrder);