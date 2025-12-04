import { useState } from 'react';
import './NavLayout.css'
import { NavLink, Outlet, Link } from 'react-router-dom'

export default function NavLayout() {
  const [dropdown,setDropdown]=useState(false);

  const DropDownHandle=()=>{
    if(dropdown){
      setDropdown(false)
    }else{setDropdown(true)}
  }
  return (
    <>
      <div className='SideBar'>
        <h2>COURSEHUB</h2>
        <hr width="75%" /><br />

        <ul className='NavLinks' type='none'>
          <li className='li-li'>
            <NavLink to="/" className={({ isActive }) => (isActive ? "link" : "")}>Dashboard</NavLink>
          </li>

          <li className='li-li'>
            <NavLink  to="/Course" className={({ isActive }) => (isActive ? "link" : "")} onClick={DropDownHandle}>Courses</NavLink>
          </li>
          {
              dropdown && (
              <>
                    <li className='li-li'><NavLink to="/Course/java" className={({ isActive }) =>isActive ? "link" : ""} state={{name:"Java Full Stack",Dur:"6 Months",Fee:55000}}>Java</NavLink></li>
                    <li className='li-li'><NavLink to="/Course/mern" className={({ isActive }) =>isActive ? "link" : ""} state={{name:"MERN Stack",Dur:"5 Months",Fee:50000}}>MERN</NavLink></li>
              </>
            
            )
              
          }

          <li className='li-li'>
            <NavLink to="/Contact" className={({ isActive }) => (isActive ? "link" : "")}>Contact</NavLink>
          </li>
          <li className='li-li'>
            <NavLink to="/WithMemo" className={({ isActive }) => (isActive ? "link" : "")}>Memo</NavLink>
          </li>

          <li className='li-li'>
            <NavLink to="/WithMemo2" className={({ isActive }) => (isActive ? "link" : "")}>CGPA MEMO</NavLink>
          </li>
          <li className='li-li'>
            <NavLink to="/ParaComp" className={({ isActive }) => (isActive ? "link" : "")}>React Memo Ex.</NavLink>
          </li>

          <li className='li-li'>
            <NavLink to="/BuggApp" className={({ isActive }) => (isActive ? "link" : "")}>BuggApp</NavLink>
          </li>
          
           <li className='li-li'>
            <NavLink to="/CartApp" className={({ isActive }) => (isActive ? "link" : "")}>CartApp</NavLink>
          </li>

          <li className='li-li'>
            <NavLink to="/Calculator" className={({ isActive }) => (isActive ? "link" : "")}>Calculator</NavLink>
          </li>

          <li className='li-li'>
            <NavLink to="/ChatApp" className={({ isActive }) => (isActive ? "link" : "")}>Chat App</NavLink>
          </li>

          <li className='li-li'>
            <NavLink to="/UserLoginPage" className={({ isActive }) => (isActive ? "link" : "")}>UserLoginPage</NavLink>
          </li>

          <li className='li-li'>
            <NavLink to="/Game" className={({ isActive }) => (isActive ? "link" : "")}>Game</NavLink>
          </li>
          

          <li className='logoutBtn'>Logout</li>
        </ul>
        <hr className='line' width="75%"/>
        <p className='copyRight'>&copy;2025 All Rights Reserved</p>
      </div>

      <div className='LoadArea'>
        <Outlet />
      </div>
    </>
  );
}
