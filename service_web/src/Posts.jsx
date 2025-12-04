export default function Posts ({title,img}){

    const style={
        width: "300px",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        borderRadius: "10px",
        padding: "20px",
        margin: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
        backdropFilter: "blur(10px)",
        textAlign: "justify"
    }
    return(
        <div style={style}>
            <h1>{title}</h1><hr />
            <img src={img} alt="photo" width={"200px"} />
        </div>
    )
}