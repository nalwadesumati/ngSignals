import { JsonPipe } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { single } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // counter = signal<number>(10);
  counter = signal<counter>({
    val: 10,
  });

  userInfo = signal<user>({
    userName: 'i am jhon',
  });
  constructor() {
    effect(() => {
      console.log(this.counter().val);
      console.log(this.userInfo().userName);
    });
  }
  onClick() {
    // this.counter.set(11);
    //   this.counter.update((c) => {
    //     console.log(c);
    //     return c + 1;
    //   });
    this.counter.update((c) => {
      return {
        ...c,
        val: c.val + 1,
      };
    });
  }
  user = signal({
    name: 'John Doe',
    age: 25,
    isActive: true,
  });

  onUserNameChange() {
    this.userInfo().userName = 'mayDoe';
  }
  onToggleName() {
    this.userInfo.update((user) => ({
      ...user,
      userName: user.userName === 'JohnDoe' ? 'mayDoe' : 'JohnDoe',
    }));
  }

  increaseAge() {
    this.user.update((u) => ({
      ...u,
      age: u.age + 1,
    }));
  }
  resetUser() {
    this.user.update((u) => ({
      ...u,
      name: 'july doe',
    }));
  }

  todoList = signal([
    { id: 1, title: 'Learn Angular Basics', completed: true },
    { id: 2, title: 'Understand Signals', completed: false },
    { id: 3, title: 'Build Todo App', completed: false },
    { id: 4, title: 'Practice Components', completed: true },
    { id: 5, title: 'Work on API Integration', completed: false },
    { id: 6, title: 'Prepare for Interview', completed: false },
  ]);
  todoTitle = signal('');

  addTodo() {
    const title = this.todoTitle().trim();

    if (!title) return;

    this.todoList.update((list) => [
      ...list,
      {
        id: Date.now(),
        title,
        completed: false,
      },
    ]);

    this.todoTitle.set('');
  }

  deleteTodo(id: number) {
    this.todoList.update((list) => list.filter((todo) => todo.id !== id));
  }

  toggleTodo(id: number) {
    this.todoList.update((list) =>
      list.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    );
  }
}
