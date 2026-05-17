// Interface representing a Todo Item
interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
  dueDate: Date;
}

// TodoList class
class TodoList {
  // Private array to store todos
  private todos: TodoItem[] = [];

  // Private counter for unique IDs
  private nextId: number = 1;

  // Add a new todo
  public addTodo(task: string, dueDate: Date): void {
    // Error handling
    if (!task.trim()) {
      throw new Error("Task description cannot be empty.");
    }

    const newTodo: TodoItem = {
      id: this.nextId++,
      task,
      completed: false,
      dueDate,
    };

    this.todos.push(newTodo);

    console.log(`Todo added: "${task}"`);
  }

  // Mark a todo as completed
  public completeTodo(id: number): void {
    const todo = this.todos.find((item) => item.id === id);

    if (!todo) {
      throw new Error(`Todo with ID ${id} not found.`);
    }

    todo.completed = true;

    console.log(`Todo with ID ${id} marked as completed.`);
  }

  // Remove a todo
  public removeTodo(id: number): void {
    const index = this.todos.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Todo with ID ${id} not found.`);
    }

    this.todos.splice(index, 1);

    console.log(`Todo with ID ${id} removed.`);
  }

  // Return all todos
  public listTodos(): TodoItem[] {
    return this.todos;
  }

  // Filter todos by completed status
  public filterTodos(completed: boolean): TodoItem[] {
    return this.todos.filter(
      (item) => item.completed === completed
    );
  }

  // Update task description
  public updateTodo(id: number, newTask: string): void {
    if (!newTask.trim()) {
      throw new Error("Updated task cannot be empty.");
    }

    const todo = this.todos.find((item) => item.id === id);

    if (!todo) {
      throw new Error(`Todo with ID ${id} not found.`);
    }

    todo.task = newTask;

    console.log(`Todo with ID ${id} updated.`);
  }

  // Clear all completed todos
  public clearCompletedTodos(): void {
    this.todos = this.todos.filter(
      (item) => !item.completed
    );

    console.log("All completed todos cleared.");
  }
}

// =========================
// Example Usage
// =========================

const todoList = new TodoList();

// Adding todos
todoList.addTodo("Learn TypeScript", new Date("2026-05-20"));
todoList.addTodo("Build a Todo App", new Date("2026-05-25"));
todoList.addTodo("Practice Coding", new Date("2026-05-30"));

// Listing all todos
console.log("All Todos:");
console.log(todoList.listTodos());

// Completing a todo
todoList.completeTodo(2);

// Updating a todo
todoList.updateTodo(3, "Practice TypeScript Daily");

// Filtering completed todos
console.log("Completed Todos:");
console.log(todoList.filterTodos(true));

// Filtering incomplete todos
console.log("Incomplete Todos:");
console.log(todoList.filterTodos(false));

// Removing a todo
todoList.removeTodo(1);

// Clearing completed todos
todoList.clearCompletedTodos();

// Final list
console.log("Final Todo List:");
console.log(todoList.listTodos());