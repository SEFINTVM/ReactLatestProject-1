import React from 'react'
import Style from './NavBar.module.css'

function NavBar() {
  return (
    <div>
        <div className={Style.NavBar}>
            <h2 className={Style.Name}>SEFIN R R</h2>
                <ul className={Style.ListNames} type='none'>
                    <li className={Style.lis}>Home</li>
                    <li className={Style.lis}>About</li>
                    <li className={Style.lis}>Others</li>
                </ul>
            <div className={Style.ConButton}>Contact</div>

        </div>
    </div>
  )
}

export default NavBar