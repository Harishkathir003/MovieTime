// import './props.css'

function Props({products}){
    


return(
    <>
    <div class="container">
        {products.map((value)=>
        <div class="card">
            <img src={value.image} alt="" />
            <h1>{value.name}</h1>
            <h3>₹{value.price}</h3>
            <h4>{value.category}</h4>
            <h5>{value.rating}</h5>
            {value.rating >= 4.5 &&(
                <p>Highly recommened</p>
            )}
            <button>Add to Cart</button>

        </div>
        )}
    </div>
    
    </>
)
}
export default Props;