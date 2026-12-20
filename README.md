# Task Manager

A simple task manager built with React. You can add, edit, delete and complete tasks, and filter them by status. Tasks are saved in the browser's local storage, so they are still there after a page refresh.

## Features
- Add a task (press Enter or click **Add**)
- Edit a task (click **Edit**, then Enter or **Save**; Esc cancels)
- Delete a task
- Mark a task as complete with the checkbox
- Filter by All, Active or Done
- Count of tasks left and a **Clear completed** button
- Responsive layout with basic styling

## Tech Stack
- React 18
- Vite
- JavaScript (ES6+), HTML5, CSS3
- Browser `localStorage` for saving data

## How to Run
Requires Node.js 18 or later.

    git clone https://github.com/Vamsidhar-Developer/task-manager-react.git
    cd task-manager-react
    npm install
    npm run dev

Then open the local address shown in the terminal (usually http://localhost:5173).

To create a production build:

    npm run build
    npm run preview

## Project Structure

    src/
      main.jsx   # app entry point
      App.jsx    # all components and task logic
      App.css    # styling

## What I Learned
- Managing state with React hooks (`useState`, `useEffect`)
- Updating lists immutably (add, edit, delete, toggle)
- Persisting data with `localStorage`
- Conditional rendering for edit mode, filters and empty states
