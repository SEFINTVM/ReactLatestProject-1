import style from './Header.module.css'
function Header(){
    return(
        <header className={style.navbar}>
            <h1 className={style.h}>My App</h1>
            <ul className={style.navlinks} type='none'>
                <li ><a href="#" className={style.nlink}>Home</a></li>
                <li ><a href="#" className={style.nlink}>Cart</a></li>
                <li ><a href="#" className={style.nlink}> About</a></li>
                <li ><a href="#" className={style.nlink}>Contact</a></li>
            </ul>

        </header>
    );
}

export default Header;