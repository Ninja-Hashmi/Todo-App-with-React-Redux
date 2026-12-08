import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addtodo } from '../features/todo/TodoSlice'

function TodoFrom() {
const [text, setText] = useState('')
const dispatch = useDispatch()
const hadleSubmit = (e)=>{
  e.preventDefault()
  if(text.length>0){
  dispatch(addtodo(text))
  setText('')}


}

  return (
   
<div className="w-full p-2">
  <form
    onSubmit={hadleSubmit}
    className="flex flex-col sm:flex-row gap-3 p-3 rounded-2xl bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 border border-purple-500/30 shadow-[0_8px_35px_rgba(139,92,246,0.18)]"
  >
    <input
      type="text"
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="What needs to be done today?"
      className="flex-1 min-w-0 py-4 px-5 rounded-xl bg-white/10 border border-white/10 text-white text-lg placeholder:text-purple-200/50 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
    />

    <input
      type="submit"
      value="＋ Add Task"
      className="py-4 px-7 rounded-xl cursor-pointer font-bold text-white bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 hover:from-violet-500 hover:to-pink-400 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-95 transition-all duration-300"
    />
  </form>
</div>

  )
}

export default TodoFrom