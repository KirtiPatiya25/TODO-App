let todoList = [
    {
        item: 'buy Milk', 
        duedate: '4/4/25'
    },

    {
        item: 'Go TO Work', 
        duedate: '10/4/25'
    }
];
displayItem();

function addTodo() {
    let inputElement = document.querySelector('#todo-input');
    let dateElement = document.querySelector('#todo-date');
    let todoItem = inputElement.value;
    let todoDate = dateElement.value;
    todoList.push(
        {
            item: todoItem, 
            duedate: todoDate
        });
    inputElement.value = ' ';
    dateElement.value = ' ';

    displayItem();
}


function displayItem() {
    let containerElement = document.querySelector('.todo-container');
    let newHtml = '';
    for(let i=0; i<todoList.length; i++){
        let{item, duedate} = todoList[i];
        newHtml += `
            <span>${item}</span>
            <span>${duedate}</span>
            <button class="todo-delete" onclick="todoList.splice(${i}, 1);
            displayItem();">Delete</button>
        `;
    }
    containerElement.innerHTML = newHtml;
}