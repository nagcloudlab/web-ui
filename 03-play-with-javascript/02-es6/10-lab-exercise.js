
// project: console based 'todos' application

// todo = {
//     id: 1,
//     title: "Learn JavaScript",
//     completed: false
// }

// - addNewTodo(title)
// - editTodo(id, newTitle)
// - deleteTodo(id)
// - completeTodo(id) - toggle completion status
// - completeAllTodos() - mark all todos as completed
// - clearCompletedTodos() - remove all completed todos
// - filterTodos(flag) -> array of todos - flag = "all" | "completed" | "active"

//-------------------------------------------
// Model
//-------------------------------------------

class Todo {
    static nextId = 1;
    constructor(title, completed = false) {
        this.id = Todo.nextId++;
        this.title = title;
        this.completed = completed;
    }
}

//-------------------------------------------
// Service
//-------------------------------------------

class TodoService {
    constructor() {
        this.todos = []; // current state of todos
    }
    addNewTodo(title) {
        const todo = new Todo(title);
        this.todos.push(todo); // mutable operation on the todos array
    }
    editTodo(id, newTitle) {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.title = newTitle; // mutable operation on the todo object
        }
    }
    deleteTodo(id) {
        const index = this.todos.findIndex(todo => todo.id === id);
        if (index !== -1) {
            this.todos.splice(index, 1); // mutable operation on the todos array
        }
    }
    completeTodo(id) {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed; // toggle completion status
        }
    }
    completeAllTodos() {
        const areAllCompleted = this.todos.every(todo => todo.completed);
        this.todos.forEach(todo => todo.completed = !areAllCompleted); // toggle all todos based on current completion status
    }
    clearCompletedTodos() {
        this.todos = this.todos.filter(todo => !todo.completed); // remove all completed todos ( immutable operation on the todos array )
    }
    filterTodos(flag) {
        switch(flag) {
            case "all":
                return this.todos;
            case "completed":
                return this.todos.filter(todo => todo.completed);
            case "active":
                return this.todos.filter(todo => !todo.completed);
            default:
                return [];
        }
    }
    
}

// ------------------------------------------
// Example Usage
// ------------------------------------------

const todoService = new TodoService();
todoService.addNewTodo("Learn JavaScript");
todoService.addNewTodo("Learn ES6");
todoService.completeTodo(1);
console.log(todoService.filterTodos("all"));
console.log(todoService.filterTodos("completed"));
console.log(todoService.filterTodos("active"));
todoService.clearCompletedTodos();
console.log(todoService.filterTodos("all"));
todoService.completeAllTodos();
console.log(todoService.filterTodos("all"));