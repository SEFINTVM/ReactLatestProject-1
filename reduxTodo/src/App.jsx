import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTodo from './Components/addtodo'
import Listtodo from './Components/listtodo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='app'>
        <h1 style={{marginTop:"-40px"}}>SF TODO APP</h1>
        <p style={{marginTop:"10px"}}>Organize Your Day Effortlessly</p><br /><br />
        <AddTodo/>
        <Listtodo/>
      </div>
    </>
  )
}

export default App
