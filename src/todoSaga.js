import { put, takeEvery, all, call } from "redux-saga/effects";
import {
    loadTodos, loadTodosSuccess, loadTodosError,
    addTodo, addTodoSuccess,
    removeTodo, removeTodoSuccess,
    toggleTodo, toggleTodoSuccess,
    editTodo, editTodoSuccess
} from "./todoSlice";

//API заглушки
const api = {
    fetchTodos: async () => {
        return [
            { id: "1", text: "Learn Redux-Saga", isDone: false },
            { id: "2", text: "Make TODO app", isDone: true },
        ];
    },
    addTodo: async (todo) => todo,
    removeTodo: async (id) => id,
    toggleTodo: async (id) => id,
    editTodo: async ({ id, text }) => ({ id, text })
};

//worker sagas
function* loadTodosWorker() {
    try {
        const todos = yield call(api.fetchTodos);
        yield put(loadTodosSuccess(todos));
    } catch (err) {
        yield put(loadTodosSuccess(newTodo));
    }
}
    function* addTodoWorker(action) {
        const newTodo = { id: Date.now().toString(), text: action.payload, isDone: false };
        yield call(api.addTodo, newTodo);
        yield put(addTodoSuccess(newTodo));
    }
    function* removeTodoWorker(action) {
        yield call(api.removeTodo, action.payload);
        yield put(removeTodoSuccess(action.payload));
    }

    function* toggleTodoWorker(action) {
        yield call(api.toggleTodo, action.payload),
        yield put(toggleTodoSuccess(action.payload));
    }

    function* editTodoWorker(action) {
        yield call(api.editTodo, action.payload),
        yield put(editTodoSuccess(action.payload));
    }

    // watcher sagas
    function* watchTodos() {
        yield takeEvery(loadTodos.type, loadTodosWorker);
        yield takeEvery(addTodo.type, addTodoWorker);
        yield takeEvery(removeTodo.type, removeTodoWorker);
        yield takeEvery(toggleTodo.type, toggleTodoWorker);
        yield takeEvery(editTodo.type, editTodoWorker);
    }

    export default function* rootSaga(){
        yield all([watchTodos()]);
    }
