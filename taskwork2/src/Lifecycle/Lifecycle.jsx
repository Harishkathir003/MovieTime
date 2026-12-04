import React from 'react'
// import './lifecycle.css'
class Lifecycle extends React.Component{
    state = {
        data:[
            {
            id : 1,
            name : "Harish",
            email : "hari1234@gmail.com",
        },
        {
            id : 2,
            name : "Vijayalakshmi",
            email : "lakshmi1234@gmail.com",
        },
        {
            id : 3,
            name : "kathir",
            email : "kathir1234@gmail.com",
        },
        {
            id : 4,
            name : "valli",
            email : "valli1234@gmail.com",
        },
        {
            id : 5,
            name : "velan",
            email : "velan1234@gmail.com",
        },
        {
            id : 6,
            name : "viji",
            email : "viji1234@gmail.com",
        },
        {
            id : 7,
            name : "Abi",
            email : "Abi1234@gmail.com",
        },
        {
            id : 8,
            name : "Priya",
            email : "priya1234@gmail.com",
        },
        {
            id : 9,
            name : "Rajesh",
            email : "rajesh1234@gmail.com",
        },
        {
            id : 10,
            name : "Guna",
            email : "guna1234@gmail.com",
        }
        ]
    };
    deleteComponent = (id)=>{
        this.setState({
            data:this.state.data.filter((product)=>
            product.id !== id
            )
        })
    }

    render(){
        return(
            <div>
                <table>
                    <tr>
                        <th>id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                    {this.state.data.map((product)=>(
                        <tr>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.email}</td>
                            <td><button onClick={()=>
                                this.deleteComponent(product.id)
                            } style={{backgroundColor:"green",color:"white"}}>Delete</button></td>
                        </tr>
                    ))}
                </table>
            </div>
        )
    }
    
}

export default Lifecycle;