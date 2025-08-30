
let todoList;
try {
  todoList = JSON.parse(localStorage.getItem('todoList')) || [
    { name: 'make dinner', dueDate: '2022-12-22' },
    { name: 'wash dishes', dueDate: '2022-12-23' }
  ];
} catch (e) {
  todoList = [
    { name: 'make dinner', dueDate: '2022-12-22' },
    { name: 'wash dishes', dueDate: '2022-12-23' }
  ];
  localStorage.removeItem('todoList');
}

 renderTodoList()

 function renderTodoList() {
 
 let todoListHTML = ''
 for(let i = 0; i < todoList.length; i++){ 
   const todo = todoList[i]
   //const name = todo.name
   //const dueDate = todo.dueDate
   const { name, dueDate } = todo
   const html = `
   <div>${name}</div>
   <div>${dueDate}</div>
    
    <button onclick="
      todoList.splice(${i}, 1)
      renderTodoList()
      saveToStorage()
    " class="delete-button">Delete</button>
     `
   todoListHTML += html
 }

 document.querySelector('.todo-list').innerHTML = todoListHTML

}

 
 function addTodo() {
    const inputElement = document.querySelector('.name-input')
    const name = inputElement.value

    const dateInput = document.querySelector('.due-date-input')
    const dueDate = dateInput.value

    todoList.push({
      //name: name,
      //dueDate: dueDate,
      name, 
      dueDate
    })



    inputElement.value = '';
    renderTodoList()
    saveToStorage()

 }

 function saveToStorage(){
  localStorage.setItem('todoList', JSON.stringify(todoList))
 }