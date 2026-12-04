import React from "react";

class Lifecycle2 extends React.Component{

    componentWillUnmount(){
        alert("Are you sure because this content will be removed")
    }

    deleteComponent = ()=>{
        this.props.remove();
    };

    render(){
        return(
            <div>
                <h1>Hello React</h1>
                <button onClick={this.deleteComponent}>Remove Component</button>
            </div>
        );
    }
}
export default Lifecycle2;