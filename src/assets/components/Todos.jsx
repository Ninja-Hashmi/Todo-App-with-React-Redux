import {useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { removeTodo, updatetodo } from '../features/todo/TodoSlice';
function TodoOperations({todo}){
  const dispatch  = useDispatch()
  const [isTodoEditable,setIsTododEditable] = useState(false)
  const [newMsg,setNewMsg] = useState(todo.text)
  const editTodo = ()=>{
    if(isTodoEditable){
      if(newMsg.length>0)
     { dispatch(updatetodo({id:todo.id,text:newMsg}))
      setIsTododEditable((prev)=>!prev)}
      else{
        dispatch(removeTodo(todo.id))
      }

    }else{
      setIsTododEditable((prev) =>!prev)
    }
    


  }
  return(
   
<div className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-amber-500/50 rounded-xl px-4 py-3 mb-3 transition-all duration-300 shadow-md group">

  {isTodoEditable ?
    <input
      className="flex-1 bg-gray-900 text-white border border-amber-500 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/40 transition-all"
      
      value={newMsg}
      onChange={(e)=>setNewMsg(e.target.value)}
    />
    :
    <span className="flex-1 text-gray-100 font-medium ">
      {todo.text}
    </span>
  }

  <button
    className="p-2 rounded-lg bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-white transition-all duration-200 hover:scale-110 active:scale-95"
    onClick={editTodo}
  >
    {isTodoEditable ? "📁" : "🖋️"}
  </button>

  <button
    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-all duration-200 hover:scale-110 active:scale-95"
    onClick={()=>dispatch(removeTodo(todo.id))}
  >
    ❌
  </button>

</div>

  )
    
}
function Todos() {
  
  const todos = useSelector((state) => state.todos.todos)

  useEffect(()=>{
    localStorage.setItem('todos',JSON.stringify(todos))
  },[todos])

 

  return (
    <div>
      {todos.map((todo) => (
       <TodoOperations key={todo.id} todo = {todo}/>
      ))}
    </div>
  );
}

export default Todos;

