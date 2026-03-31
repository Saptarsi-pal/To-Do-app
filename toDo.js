const mainTodoElem=document.querySelector(".todo-lists-item")
const inputValue=document.getElementById("inputValue")


const getTodoListFromLocal=()=>{
    return JSON.parse(localStorage.getItem("youtubeTodoList"));
}

const addTodoListLocalStorage=(localTodoLists)=>{
    return localStorage.setItem("youtubeTodoList",JSON.stringify(localTodoLists))
}

let localTodoLists=getTodoListFromLocal() || [];

const addTodoDynamicElement=(currElm)=>{
    const divElement = document.createElement("div")
    divElement.classList.add('main_todo_div')
    divElement.innerHTML=`<li>${currElm}</li><button class="deleteBtn">Delete</button>`
    mainTodoElem.append(divElement)
};

const addTodoList=(e)=>{
    e.preventDefault();

    const todoListValue=inputValue.value.trim();

    inputValue.value="";
    if(todoListValue!== "" && !localTodoLists.includes(todoListValue)){
        localTodoLists.push(todoListValue);
        localTodoLists=[...new Set(localTodoLists)]
        localStorage.setItem("youtubeTodoList",JSON.stringify(localTodoLists))


        addTodoDynamicElement(todoListValue);
    }
}

const showTodoList=()=>{
     
    localTodoLists.forEach((currElm)=>{
        addTodoDynamicElement(currElm)
    })
}

showTodoList();

const removeTodoElem=(e)=>{
    const todoRemove=e.target;
    let todoListContent =todoRemove.previousElementSibling.innerText;
    let parentElem=todoRemove.parentElement;
    localTodoLists=localTodoLists.filter((curTodo)=>{
        return curTodo!==todoListContent.toLowerCase();
    });


    addTodoListLocalStorage(localTodoLists);
    parentElem.remove();
}

mainTodoElem.addEventListener("click",(e)=>{
    e.preventDefault();
    if(e.target.classList.contains("deleteBtn")){
        removeTodoElem(e);
    }
})
document.querySelector(".btn").addEventListener("click",(e)=>{
    addTodoList(e);
})
