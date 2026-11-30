import React from 'react';

class Car extends React.Component {
    constructor() {
        super()
        this.state = {color: "Red", model: "SP 125"}
    }
    render() { 
        return <>
            <h1>My Car Color is {this.state.color} and Model is {this.state.model}</h1>
            <button onClick={() => {this.setState((previousState => {return {...previousState, color: "Blue"}}))}}>Change Color</button>
        </>
    }
}

export default Car
