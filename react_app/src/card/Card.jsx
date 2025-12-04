import cardStyle from './Card.module.css'
function Card({imglink, imTitle, imgPara}){
    return(
        <section className={cardStyle.box}>
        <div className={cardStyle.card}>
            <img src={imglink} alt="Pen" />
            <h3>{imTitle}</h3>
            <p>{imgPara}</p>
            <div className={cardStyle.btns}>
                <button type='button' className={cardStyle.bt1}>Oerder Now</button>
                <button type='button' className={cardStyle.bt1}>Add To Cart</button>
            </div>
            
        </div>
        </section>
    )
}

export default Card