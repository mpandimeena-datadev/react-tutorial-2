import {useState} from 'react';

function FavoriteColor() {
    // let color = "Blue";
    useState("Blue");
    const [color, setColor] = useState("Blue");
    return <>
        <h1>My Favorite Color is {color}</h1>
        <button onClick={() => {color = 'Blue'}}>Change Color</button>
    </>
}

export default FavoriteColor
