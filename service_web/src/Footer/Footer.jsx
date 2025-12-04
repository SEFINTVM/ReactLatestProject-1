function Footer() {
    const style={
        fontStyle:"italic",
        fontWeight:"bold",
        textAlign:"center",
        marginTop:"110px",
    }
    return(
        <div>
            <p style={style}>&copy;{new Date().getFullYear()} SF APP. All Rights Reserved</p>
        </div>
    )
}
export default Footer;