let text = document.querySelector(".input")
let btn = document.querySelector(".add")
let tasksDiv = document.querySelector(".tasks")


let notes = document.getElementById("note-text")
let noteBtn = document.getElementById("note-add")
let notesDiv = document.querySelector(".notes")


let allTaskBtn = document.querySelector(".all")
let doneTaskBtn = document.querySelector(".done")
let notDoneTaskBtn = document.querySelector(".not-done")


const iconElement = document.getElementById("icon");
const icons = [
"https://cdn-icons-png.flaticon.com/512/1827/1827392.png",
"https://cdn-icons-png.flaticon.com/512/4305/4305690.png",
"https://cdn-icons-png.flaticon.com/512/3448/3448334.png" 
];

let current = 0;

function showNextIcon() {
    iconElement.style.animation = "none";
    void iconElement.offsetWidth;
    iconElement.src = icons[current];
    iconElement.style.animation = "iconSlide 1.2s ease-in-out forwards";

    current++;
    if (current < icons.length) {
        setTimeout(showNextIcon, 1200);
    }
}

showNextIcon();

setTimeout(() => {
    document.querySelector(".splash-screen").style.display = "none";
}, 7000);


let arrayOfTasks = []

let arrayOfNotes= []

if (localStorage.getItem("tasks")){
    arrayOfTasks = JSON.parse(localStorage.getItem("tasks"))
}

if (localStorage.getItem("allNotes")){
    arrayOfNotes = JSON.parse(localStorage.getItem("allNotes"))
}

getElementFromLocalstorage()

getNotesFromLocalStorage()

btn.onclick = function (){
    if (text.value !== ""){
        addTasksToArray(text.value)
        text.value = ""
    }
}

text.addEventListener("keypress" , function (k){
    if(k.key === "Enter"){
        if (text.value !== ""){
            addTasksToArray(text.value)
            text.value = ""
        }
    }
})

tasksDiv.addEventListener("click" , (e) => {
    if (e.target.classList.contains("del")){

        deleteTaskFromLocalstorage(e.target.parentElement.getAttribute("data-id"))

        e.target.parentElement.remove()
    }

    if(e.target.classList.contains("edit")){

        let edit = document.querySelector(".edit");

            let taskDiv = e.target.parentElement;
        
            let taskTextElement = taskDiv.querySelector(".text");
        
            let input = document.createElement("input");
            input.type = "text";
            
            input.style.height = "40px"
            input.style.border = "none"
            input.style.outline = "none"
            input.style.borderRadius = "3px"
            input.style.pointerEvents = "all"

            input.value = taskTextElement.textContent;
        
            taskTextElement.innerHTML = "";
            taskTextElement.appendChild(input);
        
            input.focus();
        
            input.addEventListener("keypress", function (event) {
                if (event.key === "Enter") {
                    saveNewTaskText(taskDiv, taskTextElement, input);
                }
            });
        
            input.addEventListener("blur", function () {
                saveNewTaskText(taskDiv, taskTextElement, input);
            });
    }

    if (e.target.classList.contains("task")){

        toggleStatusTaskWith(e.target.getAttribute("data-id"))

        e.target.classList.toggle("done")
    }
})



function saveNewTaskText(taskDiv, taskTextElement, input) {
    let newText = input.value.trim();

    if (newText !== "") {
        taskTextElement.textContent = newText;

        let taskId = taskDiv.getAttribute("data-id");
        updateTaskInArray(taskId, newText);

        addElementToLocalstorageFrom(arrayOfTasks);
    } 
}

function updateTaskInArray(taskId, newText) {
    for (let i = 0; i < arrayOfTasks.length; i++) {
        if (arrayOfTasks[i].id == taskId) {
            arrayOfTasks[i].title = newText;
            break;
        }
    }
}

function addTasksToArray(taskText){
    let task = {
        id : Date.now(),
        title : taskText,
        completed : false
    }

    arrayOfTasks.push(task)

    addElementToPageFrom(arrayOfTasks)

    addElementToLocalstorageFrom(arrayOfTasks)
} 

function addElementToPageFrom(arrayOfTasks){

    tasksDiv.innerHTML = ""

    arrayOfTasks.forEach((task) => {
        let div = document.createElement("div")
        div.className = "task"
        div.setAttribute("data-id" , task.id)

        let textTask = document.createElement("p")
        textTask.appendChild(document.createTextNode(task.title))
        textTask.classList = "text"

        div.appendChild(textTask)

        let span = document.createElement("span")
        span.className = "del"
        span.appendChild(document.createTextNode("Delete"))

        let edit = document.createElement("span")
        edit.className = "edit"
        edit.appendChild(document.createTextNode("Edit"))

        if(task.completed === true){
            div.classList.add("done")
        }

        div.appendChild(edit)

        div.appendChild(span)

        tasksDiv.appendChild(div)

    })
}

function addElementToLocalstorageFrom(arrayOfTasks){
    window.localStorage.setItem("tasks" , JSON.stringify(arrayOfTasks))
}

function getElementFromLocalstorage(){
    let data = localStorage.getItem("tasks")
    if (data){
        let tasks = JSON.parse(data)
        addElementToPageFrom(tasks)
    }
} 

function deleteTaskFromLocalstorage(taskId){
    arrayOfTasks = arrayOfTasks.filter((task) => task.id != taskId)
    addElementToLocalstorageFrom(arrayOfTasks)
}

function toggleStatusTaskWith(taskId){
    for (let i = 0 ; i < arrayOfTasks.length ; i++){
        if (arrayOfTasks[i].id == taskId){
            arrayOfTasks[i].completed == false ? arrayOfTasks[i].completed = true : arrayOfTasks[i].completed = false
        }
    }
    addElementToLocalstorageFrom(arrayOfTasks)
}


doneTaskBtn.onclick = function(){
    completedTasks(arrayOfTasks)
}

allTaskBtn.onclick = function (){
    addElementToPageFrom(arrayOfTasks)
}

notDoneTaskBtn.onclick = function (){
    notCompletedTasks(arrayOfTasks)
}

function completedTasks (arrayOfTasks){
    
    arrayOfTasks = arrayOfTasks.filter((done) => done.completed)
    
    addElementToPageFrom(arrayOfTasks)
}

function notCompletedTasks (arrayOfTasks){
    
    arrayOfTasks = arrayOfTasks.filter((done) => !done.completed)
    
    addElementToPageFrom(arrayOfTasks)
}

noteBtn.onclick = function (){
    if(notes.value !== ""){
        addNotesToArray(notes.value)

        notes.value = ""
        console.log(arrayOfNotes)
    }
}

function addNotesToArray(noteText){
    let note = {
        id : Date.now(),
        title : noteText
    }
    arrayOfNotes.push(note)

    addNotesToPage(arrayOfNotes)

    addNotesToLocalStorage(arrayOfNotes)

}


function addNotesToPage(arrayOfNotes){
    notesDiv.innerHTML = ""

    arrayOfNotes.forEach((note) => {
        let noteDiv = document.createElement("div")

        let paragraph = document.createElement("p")
        paragraph.classList = "text"
        paragraph.appendChild(document.createTextNode(note.title))
        noteDiv.setAttribute("note-id" , note.id)
        noteDiv.setAttribute("class" , "note")

        noteDiv.appendChild(paragraph)

        let noteSpan = document.createElement("span")
        noteSpan.setAttribute("class" , "del")
        noteSpan.appendChild(document.createTextNode("Delete"))

        let edit = document.createElement("span")
        edit.className = "edit"
        edit.appendChild(document.createTextNode("Edit"))   

        noteDiv.appendChild(edit)

        noteDiv.appendChild(noteSpan)

        notesDiv.appendChild(noteDiv)
    })
}

notesDiv.addEventListener("click", (n) => {
    if (n.target.classList.contains("del")) {
        deleteNoteFromLocalStorage(n.target.parentElement.getAttribute("note-id"));
        n.target.parentElement.remove();
    }

    if (n.target.classList.contains("edit")) {
        let noteDiv = n.target.parentElement;
        let textNote = noteDiv.querySelector(".text");

        let input = document.createElement("input");
        input.type = "text";
        input.style.height = "40px";
        input.style.border = "none";
        input.style.outline = "none";
        input.style.borderRadius = "3px";
        input.style.pointerEvents = "all";
        input.value = textNote.textContent;

        textNote.innerHTML = "";
        textNote.appendChild(input);

        input.focus();

        input.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                saveNewNoteText(noteDiv, textNote, input);
            }
        });

        input.addEventListener("blur", function () {
            saveNewNoteText(noteDiv, textNote, input);
        });
    }
});

function saveNewNoteText (noteDiv , textNote , input){
    let newNoteText = input.value.trim()

    if (newNoteText !== ""){
        textNote.textContent = newNoteText

        let noteId = noteDiv.getAttribute("note-id")

        updateNoteInArray(noteId , newNoteText)

        addNotesToLocalStorage(arrayOfNotes)
    }else {
        textNote.textContent = input.value
    }
}

function updateNoteInArray (noteId , newNoteText) {
    for(let i = 0 ; i< arrayOfNotes.length ; i++){
        if(arrayOfNotes[i].id == noteId){
            arrayOfNotes[i].title = newNoteText
            break
        }
    }
}


function addNotesToLocalStorage (arrayOfNotes){
    window.localStorage.setItem("allNotes" , JSON.stringify(arrayOfNotes))
}

function getNotesFromLocalStorage(){
    let noteLS = localStorage.getItem("allNotes")
    if(noteLS){
        let newNotes = JSON.parse(noteLS)
        addNotesToPage(newNotes)
    }
}


function deleteNoteFromLocalStorage(noteId){
    arrayOfNotes = arrayOfNotes.filter((delNote) => delNote.id != noteId)
    addNotesToLocalStorage(arrayOfNotes)
}
