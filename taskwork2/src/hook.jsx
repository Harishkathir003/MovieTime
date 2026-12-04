import { useState } from "react";

function Hook(){
    // const [name, setName] = useState("Kathir")

    // return(
    //     <>
    //     <h1>{name}</h1>
    //     <button onClick={()=>setName("Velan")}>Change Name</button>
    //     </>
    // )

    // OR

    const [name, setName] = useState("Kathir")
    const changeName = ()=> setName("Valli")

    return(
        <>
        <h1>{name}</h1>
        <button onClick={changeName}>Change Name</button>
        </>
    )
}

export default Hook;

export function CounterState(){
    const [Count, setCount] = useState(0)
    const increase = ()=>setCount((prev)=>prev+1)
    const decrease = ()=>setCount((prev)=>prev-1)
    const remove =()=> setCount(0)

    return(
        <>
        <h1>{Count}</h1>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={remove}>Reset</button>
        </>
    )
}

export function DataDisplay(){
    const Array = ['Developer', 'Tester', 'Analyst', 'Marketer'];
    const [data, setData] = useState(Array);

    return(
        <>
        <ul>
            {data.map((value)=>
            <li>{value}</li>
            )}
        </ul>
        <ul>
            {data.map((value,index)=>{
            return <li key={index}>{value}</li>
        })}
        </ul>
        </>
    )
}