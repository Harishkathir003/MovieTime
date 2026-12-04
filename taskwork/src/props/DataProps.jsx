function DataProps(props){
    const myvalues = props.value;
    const mystyles = {color:"red",
                      textAlign:"center",
                      listStyle:"none",
                      fontSize:"25px",
                      backgroundColor:"yellow",
                      margin:"10px"
                }
    return(
        <>
        <ul>{myvalues.map((data)=>
        <li style={mystyles}>{data}</li>
        )}</ul>
        
        </>
    )
}
export default DataProps;