function Expression(){
    var data = [1,2]
    var data = ['apple','banana','cherry']
    return(
       <>
       {/* <h1>Hello {data[0]}</h1>
       <h2>Hello {data[1]}</h2>
       <h3>Hello {data[2]}</h3>
       <h4>Hello {data[3]}</h4>
       <h5>Hello {data[4]}</h5> */}

       <ul>
        {data.map((value)=>
        <li>{value}</li> )}
       </ul>

       {/* <ul>
        {data.map((value)=>
        <li>{value+1}</li> )}
       </ul> */}
       </>
    )
}

export default Expression;