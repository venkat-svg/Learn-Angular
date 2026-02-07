import { CommonModule } from '@angular/common';
import { Component, signal, computed } from '@angular/core';

interface Todo {
  id: number;
  title: string;
  isCompleted: boolean;
}

@Component({
  selector: 'app-todo-signal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-signal.html',
  styleUrl: './todo-signal.css',
})
export class TodoSignal {

  // Store todo list
  todos = signal<Todo[]>([
    { id: 1, title: 'Learn Angular Signals', isCompleted: false },
    { id: 2, title: 'Build Todo App', isCompleted: true },
    { id: 3, title: 'Practice Signals', isCompleted: false }
  ]);

  // Completed todos
  completedTodos = computed(() => {
    return this.todos().filter(t => t.isCompleted);
  });

  // Remaining todos
  remainingTodos = computed(() => {
    return this.todos().filter(t => !t.isCompleted);
  });

  // Toggle completed status
  toggleTodo(id: number) {
    const list = this.todos().map(todo => {
      if (todo.id === id) {
        return {
          ...todo,
          isCompleted: !todo.isCompleted
        };
      }
      return todo;
    });
    this.todos.set(list);
  }

  // Delete todo
  deleteTodo(id: number) {
    const list = this.todos().filter(todo => todo.id !== id);
    this.todos.set(list);
  }
}