import cardStyle from "./Card.module.css";
function Card({title,description}) {
    return(
            <div className={cardStyle.card}>
                <h2>{title}</h2>
                <p>{description}</p>
                <button className={cardStyle.btn1} type="button">Contact</button>
            </div>
        
    )
}

export default Card;