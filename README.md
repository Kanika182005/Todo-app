# 📝 React To-Do List

A simple and responsive **To-Do List application** built with React, Vite, and Tailwind CSS. Add tasks, mark them as completed, remove individual tasks, and keep track of your task counts in a clean, beginner-friendly interface.

## ✨ Features

- ➕ **Add tasks** — enter a task and add it to your list.
- ☑️ **Mark as completed** — use the checkbox to toggle a task between completed and pending.
- 🗑️ **Delete tasks** — remove an individual task from the list.
- 🧹 **Clear all tasks** — remove all currently displayed tasks with one action.
- 📊 **Task summary** — view the total number of tasks and completed-task count.
- 🌐 **Sample tasks from API** — loads the first 10 todo items from the DummyJSON Todos API when the app starts.
- 📱 **Responsive layout** — uses Tailwind CSS responsive utility classes for different screen sizes.
- 🧩 **Reusable input component** — task entry is handled by a separate `Input_box` component.

> **Data note:** Tasks are stored in React component state only. Newly added tasks and changes made during the session are not saved to localStorage or a backend, so they reset when the page is reloaded. The initial sample tasks are fetched from DummyJSON.

## 🧰 Tech Stack

| Technology | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | Component-based UI and state management with `useState` and `useEffect` |
| [Vite](https://vite.dev/) | Development server and production build tooling |
| [Tailwind CSS 4](https://tailwindcss.com/) | Responsive styling and layout utilities |
| JavaScript (ES Modules) | Task handling and API integration |
| [DummyJSON Todos API](https://dummyjson.com/docs/todos) | Provides the initial sample todo items |

## 📁 Project Structure

```text
Todo-app/
├── src/
│   ├── assets/
│   │   ├── delete.png
│   │   ├── hero.png
│   │   ├── pencil-fill(1).png
│   │   ├── todo.jpg
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   └── Input_box.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── eslint.config.js
```

### Main components

- **`App.jsx`** — manages the task list, fetches initial todos, handles completion and deletion, clears the list, and displays task counts.
- **`Input_box.jsx`** — reusable controlled input component that accepts a task and calls the `AddTask` function.
- **`main.jsx`** — mounts the React application.
- **`index.css`** — imports Tailwind CSS.
- **`App.css`** — application stylesheet.

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- Internet connection to fetch the initial sample tasks from DummyJSON

### 1. Clone the repository

```bash
git clone https://github.com/Kanika182005/Todo-app.git
cd Todo-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

### 4. Build for production

```bash
npm run build
npm run preview
```

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## 🔄 How It Works

1. When the app loads, `useEffect` requests todo data from `https://dummyjson.com/todos`.
2. The first 10 todos are mapped into the app task format and displayed.
3. The user can type a task in the input field and select **Add**. Empty or whitespace-only input is ignored.
4. Each task has a checkbox that updates its completion status.
5. The delete button removes the selected task.
6. **Clear All** empties the current task list.
7. The total and completed task counts update from the current React state.

## 🚧 Current Scope & Limitations

- Tasks are managed in client-side React state and are not persisted after a page refresh.
- The app fetches sample tasks from DummyJSON; changes made in the app are not sent back to the API.
- There is no user authentication, database, or backend service.
- API failures are logged to the browser console; a dedicated error and retry UI has not been implemented.
- The current input adds a task using the Add button; keyboard submission with Enter is not implemented.

## 🚀 Future Improvements

- Save tasks in localStorage so they remain after refreshing the page.
- Add task editing and priority levels.
- Add filters for All, Pending, and Completed tasks.
- Add due dates, reminders, and task categories.
- Add a loading indicator and friendly API error/retry state.
- Support adding tasks by pressing Enter.
- Add accessibility improvements and automated tests.

## 🤝 Contributing

Ideas and improvements are welcome. Fork the repository, create a feature branch, make your changes, and open a pull request.

## 📄 License

No license file is currently included in this repository. Add a `LICENSE` file if you want to define reuse and distribution permissions.

---

<p align="center">Built with ⚛️ React · Stay organized, one task at a time.</p>