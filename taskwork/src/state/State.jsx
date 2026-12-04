import React from "react";


class Component2 extends React.Component{


// element la ulla word ah button click panna change pannatradhu....


//     state = {
//         initialvalue : "welcome",
//         name : "guys"
//     };

//     changevalue = () =>{
//         this.setState({
//             initialvalue : "Thankyou"
//         })
//     };

//     render(){
//         return(
//            <>
//             <div>
//                 <h1>{this.state.initialvalue} <span> </span> {this.state.name}</h1>
//             </div>
//             <button onClick={this.changevalue}> click</button>
//            </>
//         )
//     }


// 


    state ={
        Count : 0
    };

    increase = ()=>{
        this.setState({Count:this.state.Count +1})
    }
    decreases = ()=>{
        this.setState({Count:this.state.Count -1})
    }
    reset = ()=>{
        this.setState({Count: 0})
    }

    render(){
        return(
            <>
            <div>
                <h1>COUNT : {this.state.Count}</h1>
                <button onClick={this.increase}>Increases</button>
                <button onClick={this.reset}>Reset</button>
                <button onClick={this.decreases}>Decreases</button>
            </div>
            
            </>
        )
    }
    

    state = {content : "Fullstack Developer"};

    hide = ()=>{
        this.setState({content:false})
    }
    show = ()=>{
        this.setState({content})
    }

    render(){
        return(
            <>
            <div>
                <h1>{this.state.content}</h1>
                <button onClick={this.hide}>Hide</button>
                <button onClick={this.show}>Show</button>
            </div>
            
            </>
        )
    }



}

export default Component2;