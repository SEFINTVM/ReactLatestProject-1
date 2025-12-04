import { configureStore } from "@reduxjs/toolkit";
import ToDoReducer, { toDoSlider } from "../reducers/TodoReducer";
 

export default configureStore({
    reducer:{
        toDo:ToDoReducer,
    },
})