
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

 todoList.forEach((todo, index) => {
   //const name = todo.name
   //const dueDate = todo.dueDate
   const { name, dueDate } = todo
   const html = `
   <div>${name}</div>
   <div>${dueDate}</div>
    
    <button 
      saveToStorage()
    " class="delete-button js-delete-todo-button">Delete</button>
     `
   todoListHTML += html
 })


 document.querySelector('.todo-list').innerHTML = todoListHTML

 document.querySelectorAll('.js-delete-todo-button')
 .forEach((deleteButton, index) => {
  deleteButton.addEventListener('click', () => {
    todoList.splice(index, 1)
      renderTodoList()
  } )

 });

}


document.querySelector('.js-add-todo-button').addEventListener('click', () => {
  addTodo();
})
 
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