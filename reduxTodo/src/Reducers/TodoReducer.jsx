import { createSlice } from "@reduxjs/toolkit";

export const toDoSlider=createSlice({
    name:"todo",
    initialState:{todoList:[]},
    reducers:{
        addToDo:(state,action)=>{
            let newToDoList={
                id:Math.random(),
                content:action.payload.newContent
            }
            state.todoList.push(newToDoList);
            console.log("step 4 : Content Added ", newToDoList);
            

        },
        deleteToDo:(state,action)=>{
            let {todoList}=state;
            state.todoList=todoList.filter((item)=>item.id!==action.payload.id)
        },
        editToDo:(state,action)=>{
            console.log("step 4 : edited value storre");
            
            let {todoList}=state;
            state.todoList=todoList.map((item)=>item.id===action.payload.id?action.payload:item)
        }
    }
})

export const {addToDo,deleteToDo,editToDo}=toDoSlider.actions;

export default toDoSlider.reducer;

