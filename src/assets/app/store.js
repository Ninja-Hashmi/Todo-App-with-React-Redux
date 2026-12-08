import { configureStore } from "@reduxjs/toolkit";
import Todoreducer from "../features/todo/TodoSlice";

export const store = configureStore({
    reducer:{
        todos: Todoreducer
    }
})

