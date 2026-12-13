#!/usr/bin/env node

const programs = {
  1: `
// ==========================================
// PROGRAM 1: Student Admission Form (HTML/JS + Git)
// HOW TO RUN:
// 1. Save as 1form.html and double-click to open in browser
// 2. Git commands: git init -> git add 1form.html -> git commit -m "init"
// ==========================================
<!DOCTYPE html>
<html>
<body>
  <h3>Student Admission Form</h3>
  <form id="f">
    <input id="n" placeholder="Name">
    <input id="e" placeholder="Email">
    <button type="submit">Submit</button>
  </form>
  <p id="out"></p>
  <script>
    f.onsubmit = (ev) => {
      ev.preventDefault();
      if (!n.value.trim() || !e.value.includes('@')) {
        out.style.color = 'red';
        out.textContent = 'Invalid Name or Email';
        return;
      }
      out.style.color = 'green';
      out.textContent = \`Admitted: \${n.value} (\${e.value})\`;
    };
  </script>
</body>
</html>
`,

  2: `
// ==========================================
// PROGRAM 2: Weather Info Viewer (Fetch API + Promises)
// HOW TO RUN:
// 1. Replace YOUR_API_KEY with OpenWeatherMap key
// 2. Save as 2weather.html and double-click to open in browser
// ==========================================
<!DOCTYPE html>
<html>
<body>
  <input id="c" placeholder="City (e.g., Bengaluru)">
  <button onclick="getW()">Get Weather</button>
  <pre id="out"></pre>
  <script>
    function getW() {
      fetch(\`https://api.openweathermap.org/data/2.5/weather?q=\${c.value}&units=metric&appid=YOUR_API_KEY\`)
        .then(r => r.ok ? r.json() : Promise.reject('City not found'))
        .then(d => out.textContent = \`\${d.name}: \${d.main.temp}°C, \${d.weather[0].description}\`)
        .catch(err => out.textContent = err);
    }
  </script>
</body>
</html>

`,

  3: `
// ==========================================
// PROGRAM 3: Responsive Portfolio Website
// HOW TO RUN:
// Save as 3portfolio.html and double-click to open in browser
// ==========================================
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: sans-serif; max-width: 700px; margin: auto; padding: 20px; }
    .box { border: 1px solid #ccc; padding: 15px; margin-top: 10px; border-radius: 6px; }
  </style>
</head>
<body>
  <h2>Rayees Akbar</h2>
  <p>CSE (Data Science) | NHCE Bengaluru</p>
  <div class="box"><b>Skills:</b> Python, Node.js, Angular, React, MongoDB</div>
  <div class="box"><b>Projects:</b> FinTech RAG System, MEAN/MERN Apps</div>
</body>
</html>
`,

  4: `
// ==========================================
// PROGRAM 4: RESTful API with Node.js & Express (Terminal Auto-Test)
// HOW TO RUN:
// 1. npm install express
// 2. Save as 4term.js -> run: node 4term.js
// ==========================================
const express = require("express");
const app = express();
app.use(express.json());

let products = [{ id: 1, name: "Laptop", price: 1200 }];

app.get("/api/products", (req, res) => res.json(products));
app.post("/api/products", (req, res) => {
  const p = { id: 2, ...req.body };
  products.push(p);
  res.json(p);
});

app.listen(3000, async () => {
  const URL = "http://localhost:3000/api/products";
  console.log("1. GET:", await (await fetch(URL)).json());
  console.log("2. POST:", await (await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Mouse", price: 25 })
  })).json());
  console.log("3. Updated:", await (await fetch(URL)).json());
  process.exit(0);
});
`,

  5: `
// ==========================================
// PROGRAM 5: Contact Manager with JWT Auth (Secret Key = "123")
// HOW TO RUN:
// 1. npm install express mongoose jsonwebtoken
// 2. Ensure MongoDB is running -> Save as 5term.js -> run: node 5term.js
// ==========================================
const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/contactsDB");
const Contact = mongoose.model("Contact", { name: String, phone: String });

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  jwt.verify(token, "123", (err, u) => err ? res.status(401).end() : (req.user = u, next()));
};

app.post("/login", (req, res) => res.json({ token: jwt.sign({ user: "admin" }, "123") }));
app.post("/contacts", auth, async (req, res) => res.json(await Contact.create(req.body)));
app.get("/contacts", auth, async (req, res) => res.json(await Contact.find()));

app.listen(5000, async () => {
  const URL = "http://localhost:5000";
  const { token } = await (await fetch(\`\${URL}/login\`, { method: "POST" })).json();
  console.log("1. Token:", token);
  console.log("2. Created:", await (await fetch(\`\${URL}/contacts\`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: \`Bearer \${token}\` },
    body: JSON.stringify({ name: "Rayees", phone: "9876543210" })
  })).json());
  console.log("3. All:", await (await fetch(\`\${URL}/contacts\`, {
    headers: { Authorization: \`Bearer \${token}\` }
  })).json());
  process.exit(0);
});
`,

  6: `
// ==========================================
// PROGRAM 6: Project Management CRUD with Express & MongoDB
// HOW TO RUN:
// 1. npm install express mongoose
// 2. Save as 6term.js -> run: node 6term.js
// ==========================================
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/pmDB");
const Task = mongoose.model("Task", { title: String, status: { type: String, default: "Pending" } });

app.post("/tasks", async (req, res) => res.json(await Task.create(req.body)));
app.get("/tasks", async (req, res) => res.json(await Task.find()));
app.put("/tasks/:id", async (req, res) => res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete("/tasks/:id", async (req, res) => res.json(await Task.findByIdAndDelete(req.params.id)));

app.listen(3000, async () => {
  const URL = "http://localhost:3000/tasks";
  const t = await (await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Build API" })
  })).json();
  console.log("1. Created:", t);
  console.log("2. Updated:", await (await fetch(\`\${URL}/\${t._id}\`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Completed" })
  })).json());
  console.log("3. Read:", await (await fetch(URL)).json());
  await fetch(\`\${URL}/\${t._id}\`, { method: "DELETE" });
  console.log("4. Deleted ID:", t._id);
  process.exit(0);
});
`,

  7: `
// ==========================================
// PROGRAM 7: Student Registration Form in Angular (Template & Reactive)
// HOW TO RUN:
// 1. ng new studentApp --routing=false --style=css --ssr=false --skip-git
// 2. Paste into src/app/app.ts -> run: ng serve --open
// ==========================================
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: \`
    <div style="font-family: sans-serif; padding: 20px;">
      <h3>1. Template-Driven Form</h3>
      <form #tf="ngForm" (ngSubmit)="submitTemplate(tf)">
        <input name="name" ngModel required placeholder="Student Name">
        <input name="usn" ngModel required placeholder="USN">
        <button [disabled]="tf.invalid">Submit</button>
      </form>
      <p *ngIf="tOut"><b>Output:</b> {{ tOut }}</p>
      <hr>
      <h3>2. Reactive Form</h3>
      <form [formGroup]="rf" (ngSubmit)="submitReactive()">
        <input formControlName="name" placeholder="Student Name">
        <input formControlName="email" placeholder="Email">
        <span style="color:red" *ngIf="rf.get('email')?.invalid && rf.get('email')?.touched">Valid email required</span>
        <button [disabled]="rf.invalid">Register</button>
      </form>
      <p *ngIf="rOut"><b>Output:</b> {{ rOut }}</p>
    </div>
  \`
})
export class AppComponent {
  private fb = inject(FormBuilder);
  tOut = '';
  rOut = '';
  rf = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]]
  });
  submitTemplate(f: any) { this.tOut = JSON.stringify(f.value); }
  submitReactive() { this.rOut = JSON.stringify(this.rf.value); }
}
export { AppComponent as App };
`,

  8: `
// ==========================================
// PROGRAM 8: Movie Review System in Angular (Routing + Service + @Input)
// HOW TO RUN:
// 1. ng new movieApp --routing=true --style=css --ssr=false --skip-git
// 2. Put routes in src/app/app.routes.ts and component code in src/app/app.ts
// 3. Run: ng serve --open
// ==========================================

// --- FILE 1: src/app/app.routes.ts ---
import { Routes } from '@angular/router';
import { LoginComponent, HomeComponent } from './app';
export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'home', component: HomeComponent }
];

// --- FILE 2: src/app/app.ts ---
import { Component, Injectable, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  reviews = [{ movie: 'Inception', rating: 5, text: 'Mind-bending sci-fi!' }];
  add(r: any) { this.reviews.push(r); }
}

@Component({
  selector: 'app-review-item',
  standalone: true,
  template: \`<p><b>{{ item.movie }}</b> ({{ item.rating }}/5): {{ item.text }}</p>\`
})
export class ReviewItemComponent { @Input() item: any; }

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: \`
    <div style="padding:20px; font-family:sans-serif;">
      <h3>Movie Review Login</h3>
      <input [(ngModel)]="user" placeholder="Enter Username">
      <button (click)="login()">Login</button>
    </div>
  \`
})
export class LoginComponent {
  user = '';
  private router = inject(Router);
  login() { if (this.user.trim()) this.router.navigate(['/home']); }
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ReviewItemComponent],
  template: \`
    <div style="padding:20px; font-family:sans-serif;">
      <h3>Add Movie Review</h3>
      <form #f="ngForm" (ngSubmit)="submit(f)">
        <input name="movie" [(ngModel)]="m.movie" required placeholder="Movie Name">
        <input name="rating" type="number" min="1" max="5" [(ngModel)]="m.rating" required>
        <input name="text" [(ngModel)]="m.text" required placeholder="Comment">
        <button [disabled]="f.invalid">Post Review</button>
      </form>
      <hr>
      <app-review-item *ngFor="let r of srv.reviews" [item]="r"></app-review-item>
    </div>
  \`
})
export class HomeComponent {
  srv = inject(ReviewService);
  m = { movie: '', rating: 5, text: '' };
  submit(f: any) { this.srv.add({ ...this.m }); f.resetForm({ rating: 5 }); }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: \`<router-outlet></router-outlet>\`
})
export class App {}
export { App as AppComponent };
`,

  9: `
// ==========================================
// PROGRAM 9: To-Do List in React (State & Props)
// HOW TO RUN:
// 1. npm create vite@latest todoApp -- --template react -> cd todoApp -> npm install
// 2. Replace src/App.jsx -> run: npm run dev
// ==========================================
import { useState } from 'react';

function TodoItem({ text, onDelete }) {
  return <li>{text} <button onClick={onDelete}>Delete</button></li>;
}

export default function App() {
  const [todos, setTodos] = useState(['Learn React', 'Complete Lab']);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, input]);
    setInput('');
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h3>React To-Do List</h3>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Enter task" />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((t, i) => (
          <TodoItem key={i} text={t} onDelete={() => setTodos(todos.filter((_, idx) => idx !== i))} />
        ))}
      </ul>
    </div>
  );
}
`,

  10: `
// ==========================================
// PROGRAM 10: Login and Signup Form in React
// HOW TO RUN:
// 1. npm create vite@latest authApp -- --template react -> cd authApp -> npm install
// 2. Replace src/App.jsx -> run: npm run dev
// ==========================================
import { useState } from 'react';

export default function App() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', pass: '' });
  const [msg, setMsg] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setMsg(\`\${isSignup ? 'Signed Up' : 'Logged In'}: \${form.email}\`);
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h3>{isSignup ? 'Signup' : 'Login'} Form</h3>
      <form onSubmit={submit}>
        {isSignup && <input placeholder="Name" required onChange={e => setForm({ ...form, name: e.target.value })} />}<br/><br/>
        <input type="email" placeholder="Email" required onChange={e => setForm({ ...form, email: e.target.value })} /><br/><br/>
        <input type="password" placeholder="Password" required onChange={e => setForm({ ...form, pass: e.target.value })} /><br/><br/>
        <button type="submit">{isSignup ? 'Register' : 'Login'}</button>
      </form>
      <button onClick={() => setIsSignup(!isSignup)} style={{ marginTop: 10 }}>
        Switch to {isSignup ? 'Login' : 'Signup'}
      </button>
      <p><b>{msg}</b></p>
    </div>
  );
}
`,

  11: `
// ==========================================
// PROGRAM 11: Task Manager (MEAN Stack)
// HOW TO RUN:
// Terminal 1: node 11server.js
// Terminal 2: ng new meanTasks --routing=false --style=css --ssr=false --skip-git -> ng serve --open
// ==========================================

// --- BACKEND: 11server.js ---
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/meanTaskDB");
const Task = mongoose.model("Task", { title: String, done: { type: Boolean, default: false } });
app.get("/tasks", async (req, res) => res.json(await Task.find()));
app.post("/tasks", async (req, res) => res.json(await Task.create(req.body)));
app.put("/tasks/:id", async (req, res) => res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete("/tasks/:id", async (req, res) => res.json(await Task.findByIdAndDelete(req.params.id)));
app.listen(5000, () => console.log("MEAN API on 5000"));

// --- FRONTEND CONFIG: src/app/app.config.ts ---
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = { providers: [provideHttpClient()] };

// --- FRONTEND APP: src/app/app.ts ---
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: \`
    <div style="padding:20px; font-family:sans-serif;">
      <h3>MEAN Task Manager</h3>
      <input [(ngModel)]="title" placeholder="New Task">
      <button (click)="add()">Add</button>
      <ul>
        <li *ngFor="let t of tasks">
          <span [style.textDecoration]="t.done ? 'line-through' : 'none'">{{ t.title }}</span>
          <button (click)="toggle(t)">Toggle</button>
          <button (click)="del(t._id)">Delete</button>
        </li>
      </ul>
    </div>
  \`
})
export class App implements OnInit {
  private http = inject(HttpClient);
  tasks: any[] = [];
  title = '';
  url = 'http://localhost:5000/tasks';
  ngOnInit() { this.load(); }
  load() { this.http.get<any[]>(this.url).subscribe(d => this.tasks = d); }
  add() { if (this.title.trim()) this.http.post(this.url, { title: this.title }).subscribe(() => { this.title = ''; this.load(); }); }
  toggle(t: any) { this.http.put(\`\${this.url}/\${t._id}\`, { done: !t.done }).subscribe(() => this.load()); }
  del(id: string) { this.http.delete(\`\${this.url}/\${id}\`).subscribe(() => this.load()); }
}
export { App as AppComponent };
`,

  12: `
// ==========================================
// PROGRAM 12: Online Book Store (MERN Stack)
// HOW TO RUN:
// Terminal 1: node 12server.js
// Terminal 2: npm create vite@latest mernBooks -- --template react -> cd mernBooks -> npm install -> npm run dev
// ==========================================

// --- BACKEND: 12server.js ---
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/mernBookStoreDB");
const Book = mongoose.model("Book", { title: String, author: String, price: Number });
app.get("/books", async (req, res) => res.json(await Book.find()));
app.post("/books", async (req, res) => res.json(await Book.create(req.body)));
app.delete("/books/:id", async (req, res) => res.json(await Book.findByIdAndDelete(req.params.id)));
app.listen(5000, () => console.log("MERN API on 5000"));

// --- FRONTEND: src/App.jsx ---
import { useEffect, useState } from 'react';
export default function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', price: '' });
  const API = 'http://localhost:5000/books';
  const load = async () => setBooks(await (await fetch(API)).json());
  useEffect(() => { load(); }, []);
  const addBook = async (e) => {
    e.preventDefault();
    await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    setForm({ title: '', author: '', price: '' });
    load();
  };
  const delBook = async (id) => { await fetch(\`\${API}/\${id}\`, { method: 'DELETE' }); load(); };
  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h3>Online Book Store (MERN)</h3>
      <form onSubmit={addBook}>
        <input placeholder="Title" value={form.title} required onChange={e => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Author" value={form.author} required onChange={e => setForm({ ...form, author: e.target.value })} />
        <input type="number" placeholder="Price" value={form.price} required onChange={e => setForm({ ...form, price: e.target.value })} />
        <button type="submit">Add Book</button>
      </form>
      <ul>
        {books.map(b => (
          <li key={b._id}><b>{b.title}</b> by {b.author} — ₹{b.price} <button onClick={() => delBook(b._id)}>Delete</button></li>
        ))}
      </ul>
    </div>
  );
}
`
};

const num = process.argv[2];
if (programs[num]) {
  console.log(programs[num]);
} else {
  console.log("Usage: fsd <program_number 1-12>   (e.g., fsd 5)");
}

module.exports = programs;

