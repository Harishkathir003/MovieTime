import { useState } from "react"
// import './setState.css'

function Table(){
    const value = [
        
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
            name : "Senthil",
            email : "senthil1234@gmail.com",
        },
        {
            id : 8,
            name : "Guna",
            email : "guna1234@gmail.com",
        },
        {
            id : 9,
            name : "Velu",
            email : "velu1234@gmail.com",
        },
        {
            id : 10,
            name : "Thambi",
            email : "thambi1234@gmail.com",
        }
        
    ]

    const [state, setState] = useState(value)

   const deleteComponent = (id) =>{
    setState(
        state.filter((product)=>
            product.id !== id)
    )
   }

    return(
        <>
        <table>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>Email</th>
                <th>Action</th>
            </tr>
            {state.map((data ,index)=>{
                return (
                <tr>
                    <td key={index}>{data.id}</td>
                    <td key={index}>{data.name}</td>
                    <td key={index}>{data.email}</td>
                    <td key={index}><button onClick={()=>deleteComponent(data.id)}>Delete</button></td>
                </tr>
                )
            })}
        </table>
        </>
    )
}
export default Table;