import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: "todo",
    initialState: {
        items: [],
        isLoading: false,
        error: null,
    },
    reducers: {
        //actions для saga
        loadTodos: (state) => { state.isLoading = true; },
        loadTodosSuccess: (state, action) => {
            state.isLoading = false;
            state.items = action.payload;
        },
        loadTodosError: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },

        addTodo: (state, action) => {},
        addTodoSuccess: (state, action) => {
            state.items.push(action.payload);
        },

        removeTodo: (state, action) => {},
        removeTodoSuccess: (state, action) => {
            state.items = state.items.filter(t => t.id !== action.payload);
        },

        toggleTodo: (state, action) => {},
        toggleTodoSuccess: (state, action) => {
            const todo = state.items.find(t => t.id === action.payload);
            if (todo) todo.isDone = !todo.isDone;
        },

        editTodo: (state, action) => {},
        editTodoSuccess: (state, action) => {
            const { id, text } = action.payload;
            const todo = state.items.find(t => t.id === id);
            if (todo) todo.text = text;
        },

        clearTodos: (state) => {
            state.items = [];
        },
    },
});

export const {
    loadTodos, loadTodosSuccess, loadTodosError, 
    addTodo, addTodoSuccess,
    removeTodo, removeTodoSuccess,
    toggleTodo, toggleTodoSuccess,
    editTodo, editTodoSuccess,
    clearTodos
} = todoSlice.actions;

export default todoSlice.reducer;