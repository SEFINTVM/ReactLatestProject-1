import Card from '../card/Card.jsx'
import style2 from './Product.module.css'
import penim from '../assets/pen1.jpg'
import penim2 from '../assets/pen2.jpg'
import book1 from '../assets/book1.jpg'
import book2 from '../assets/book2.jpg'
function Products(){
    return(
        <>
            <h1 className={style2.head2}><u>PRODUCTS</u></h1>
            <section className={style2.box}>
                <Card imglink={penim} imTitle='Parker Pen' imgPara='Stylish and formal type pen for office,school pupose'/>
                <Card imglink={penim2} imTitle='Hero Pen' imgPara='Ink Pen, Good for sign and gift type'/>
                <Card imglink={book1} imTitle='PaperGrid' imgPara='The PaperGrid Notebook, smooothe,high quality'/>
                <Card imglink={book2} imTitle='Classmate' imgPara='The Classmate Notebook, smooothe,high quality recommended'/>

            </section>
        </>
    )
}

export default Products
