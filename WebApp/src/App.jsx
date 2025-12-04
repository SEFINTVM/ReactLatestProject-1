import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavLayout from './Components/NavLayout'
import { BrowserRouter, Route, Routes, useRoutes } from 'react-router-dom'
import Dashboard from './Components/Dashboard'
import Course from './Components/Course'
import Contact from './Components/Contact'
import Mern from './Components/mern'
import Java from './Components/java'
import WithMemo from './Components/WithMemo'
import WithMemo2 from './Components/WithMemo2'
import ParentComponent from './Components2/ParentComponent'
import BuggApp from './Components/BuggApp'
import CartApp from './Components/CartApp'
import Calculator from './Components/Calculator'
import UserLoginPage from './Components/UserLoginPage'
import ChatApp from './Components/ChatApp'
import Game from './Components/Game'

function App() {
  const [count, setCount] = useState(0)

  // const element=useRoutes([
    
  //     {
  //       path:"/",
  //       element:<NavLayout/>,
  //       children:[
  //         {path:"Dashboard",element:<Dashboard/>},
  //         {path:"Course",element:<Course/>,children:[{path:"mern", element:<Mern/>},{path:"java",element:<Java/>}]},
  //         {path:"Contact",element:<Contact/>},
  //       ]
  //     }]
  // )

  return (
    // element
    <>
      
          

          <Routes>
              <Route path="/" element={<NavLayout />}>
                
                <Route index element={<Dashboard />} />

                <Route path="Course" element={<Course />}>
                  <Route path="java" element={<Java />} />
                  <Route path="mern" element={<Mern />} />
                </Route>

                <Route path="Contact" element={<Contact />} />
                <Route path='WithMemo' element={<WithMemo/>}></Route>
                <Route path='WithMemo2' element={<WithMemo2/>}></Route>
                <Route path='ParaComp' element={<ParentComponent/>}></Route>
                <Route path="BuggApp" element={<BuggApp/>}></Route>
                <Route path="CartApp" element={<CartApp/>}></Route>
                <Route path="Calculator" element={<Calculator/>}></Route>
                <Route path="UserLoginPage" element={<UserLoginPage/>}></Route>
                <Route path="ChatApp" element={<ChatApp/>}></Route>
                <Route path='Game' element={<Game/>}></Route>

              </Route>
          </Routes>

          
      
      
    </> 
  )
}

export default App
