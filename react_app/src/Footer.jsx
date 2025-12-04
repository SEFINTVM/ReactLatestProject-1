function Footer(){
    const style={
        fontStyle:"italic",
        fontWeight:"bold",
        textAlign:"center",
        marginTop:"110px",
        zIndex:"1000"
    }
    
    return(
        <div>
            <p style={style}>&copy;{new Date().getFullYear()} MyApp. All Rights Reserved</p>
        </div>
    )
}

export default Footer; 