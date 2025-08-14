/* ДЗ 20.1. TODO з Jquery та Bootstrap
Переробити ToDo-list з використанням Jquery
За допомогою Bootstrap створити модальне вікно до TODO list, яке по кліку на завдання буде показувати вікно з його текстом. Наприклад:
*/

/* Доробити TODO лист, в якому буде можливість:

Додати завдання
Видалити завдання
Відзначити як виконану
Усі дані повинні зберегтися після перезавантаження сторінки. */
// $(document).ready(function(){

const addBtn = $('.form__btn');
const todosUl = $('.js-todos__wrapper');
const textInputUser = $('.js-form__input');


// збереження LI
function saveTodos(){
    const todos = [];
    $('.todo-item').each(function() {
        todos.push({
            text: $(this).find('.todo-item__description').text(),
            checked: $(this).hasClass('todo-item__checked')
        });
    });
    localStorage.setItem('todos', JSON.stringify(todos));
}
// створення LI
function createTodoEl(text, checked = false){
    const $li =  $('<li>',  {
        class: 'todo-item' + (checked ? ' todo-item___checked' : '')
    });
    const $checkbox = $('<input>', { 
        type: 'checkbox' 
    }).prop('checked', checked);
    const $span = $('<span>', { 
        class: 'todo-item__description', text 
    });
    const $btn = $('<button>', { 
        class: 'todo-item__delete', text: 'Видалити' 
    });
    $li.append($checkbox, $span, $btn).appendTo(todosUl);
}
// localStorage
function loadTodos(){
    todosUl.empty();
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    $.each(todos, function(_, todo) {createTodoEl(todo.text, todo.checked)});
}
loadTodos();

// Додавання елемента
addBtn.on('click', function (e) {
    e.preventDefault();
    const text = $.trim(textInputUser.val());
    if (!text) {
        alert('field cannot be empty!');
        return;
    }
    createTodoEl(text);
    saveTodos();
    textInputUser.val('');
})

//видалення елемента
todosUl.on('click', '.todo-item__delete',function(){
    $(this).closest('.todo-item').remove();
    saveTodos();
});
// зміна чекбокс
todosUl.on('change', 'input[type="checkbox"]',function(){
    $(this).closest('.todo-item').toggleClass('todo-item__checked', this.checked);
    saveTodos();
});
