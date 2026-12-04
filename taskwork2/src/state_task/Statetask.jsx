import React from "react";

class Hexcolor extends React.Component {

    state = { hexColor: "#FFFFFF"};

    hex = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

    randomColor = () => {
        const randomIndex = Math.floor(Math.random() * 16);

        return this.hex[randomIndex];
    };

    hexColor = () => {

        let hexColor = "#";

        for (let i = 1; i <= 6; i++) {
            hexColor += this.randomColor();
        }

        this.setState({hexColor: hexColor });
    };

    render() {

        return (
            <div style={{backgroundColor: this.state.hexColor, height: "100vh" }} >

                <h1 style={{ backgroundColor: "white", color: this.state.hexColor }}>
                    {this.state.hexColor}
                </h1>

                <button onClick={this.hexColor} > Change Color </button>

            </div>
        );
    }
}

export default Hexcolor;