import { useEffect,useState } from "react";

function DataDisplayEffect(){

    const [value,setValue] = useState(0)
    const [content,setContent] = useState("Javascript")
    useEffect(()=>{
        setTimeout(()=>{
        alert("Page Rendered")},1000)
    },[content])

    // useEffect (()=>{
    //     alert("Page is rendered")
    // })

    const onChangeValue = ()=>setValue((prev)=>prev+1)

    const onChangeContent = ()=>setContent("React")
    return(
        <>
        <h1>Value is {value}</h1>
        <h1>Hello {content}</h1>
        <button style ={{padding:"5px 10px", background: "red", color: "white"}} onClick = {onChangeValue}>Submit</button>
          <button style ={{padding:"5px 10px", background: "red", color: "white"}}onClick = {onChangeContent}>Update</button>
        </>

    )
}

export default DataDisplayEffect;

export function FetchDataDisplay(){
    const [loading,setLoading] = useState(true);
    const [data,setData] = useState([])
    const user_data = [
        {id:1,username : "abc",role : "developer"},
         {id:2,username : "xyz",role : "developer"},
          {id:3,username : "mno",role : "tester"}

    ]
    useEffect(()=>{
        setTimeout(()=> { 
            setData(user_data);
            setLoading(false)
        }
            ,2000)
    })

    return(
        <>
        {loading ? <h1>Data not Found</h1> : <div>
            
            <table>
                <thead>
                    <tr>
                    <th>ID</th>
                    <th>USERNAME</th>
                    <th>ROLE</th>
                    </tr>
                </thead>

                <tbody>
               
                    {data.map((value) =>
                    {
                       return( <tr>
                        <td>{value.id}</td>
                        <td>{value.username}</td>
                        <td>{value.role}</td>
                        </tr>)
                    })}
                
                </tbody>
            </table>
            
            
            </div>}

        </>
    )
}