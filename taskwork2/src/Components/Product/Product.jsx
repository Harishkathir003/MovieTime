import img1 from "../../assets/iphone_18.webp";
import img2 from "../../assets/macbook.jpg";
import img3 from "../../assets/airpods.webp";
import img4 from "../../assets/specker.webp";
import img5 from "../../assets/smartwatch.webp";

import "./Product.css";


function Product() {
    
    const products = [
        {
            name : "IPHONE 18 PRO",
            rate : "1,65,000/-",
            image : img1
        },

        {
            name : "MACBOOK NEO",
            rate : "1,20,000/-",
            image : img2
        },
        
        {
            name : "AIRPODS MAX",
            rate : "65,000/-",
            image : img3
        },
        
        {
            name : "SPEAKER",
            rate : "10,000/-",
            image : img4
        },
        
        {
            name : "SMARTWATCH",
            rate : "15,000/-",
            image : img5
        },
        

    ]

    return(
        <>
        <head>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" />
        </head>
        <div className="container">
           { products.map((value)=>
           <div>
                <img src={value.image} alt="" />
                <h2>{value.name}</h2>
                <h3>{value.rate}</h3>
                <button><i className="fa-solid fa-cart-shopping"></i>Add to Cart</button>
           </div>
        )}
        </div>
        </>
    )
}

export default Product;