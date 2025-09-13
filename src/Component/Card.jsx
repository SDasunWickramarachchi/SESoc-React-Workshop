function Card(props){
    return (
        <div>
    
            <div className="Card"> 
                <img src={props.img} alt="" width='300px'height='150px' ></img>
                <h1>Hello {props.name}</h1>
                <p>{props.para}</p>
            </div>
        </div>
    )
}
export default Card;
