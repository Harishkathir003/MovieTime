import React from "react";

class Lifecycle extends React.Component{

    state = {
        value : "Welcome",
        count : 0,
        updateMessage : ""
    };
    componentDidMount(){
        setTimeout(()=>{
            this.setState({
                value : "Thank you"
            })
        },5000);
    
    }

    changeValue =() =>{
        this.setState({
            value : "Learn React"
        });

    };
    increaseCount = ()=>{
        this.setState({
            count: this.state.count +1
        })
    }

    componentDidUpdate(prevprops,prevState){
        if(prevState.value !== this.state.value){
            this.setState({
                updateMessage : `value changed from ${prevState.value} to ${this.state.value}`
            })
        }

         if(prevState.count !== this.state.count){
            this.setState({
                updateMessage : `count changed from ${prevState.count} to ${this.state.count}`
            })
        }

    }
    render(){
        return(
            <>
            <div>
                <h1>React Class Component Lifecycle</h1>
                <h1>value :{this.state.value}</h1>
                <h1>count : {this.state.count}</h1>
                <p>Update Message : {this.state.updateMessage}</p>
                <button onClick={this.changeValue}>Change Value</button>
                <button onClick={this.increaseCount}>Increase Count</button>
                <button></button>
            </div>
            </>
        )
    }
}

export default Lifecycle;