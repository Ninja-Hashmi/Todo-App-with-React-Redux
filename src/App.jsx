import { useState } from 'react'
import './App.css'
import Todos from './assets/components/Todos'
import TodoFrom from './assets/components/TodoFrom'

function App() {

  return(
    <div>
      <TodoFrom/>
      <Todos/>
    </div>
  )
}

export default App
