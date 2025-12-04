import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Lapp from './Lapp.jsx'
import ProdApp from './ProdApp.jsx'
import MoviesApp from './MovieApp.jsx'
import Form from './form.jsx'
import LogApp from './LogApp.jsx'
import Mode from './Mode.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Lapp /> */}
    {/* <ProdApp/> */}
    {/* <MoviesApp/> */}
    {/* <Form></Form> */}
    <LogApp/>
    {/* <Mode/> */}
  </StrictMode>,
)
