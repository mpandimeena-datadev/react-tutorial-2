import { useState } from "react";

function Scooter() {
    const [color, setColor] = useState("Matt Grey");
    const [brand, setBrand] = useState("Matt Grey");
    const [model, setModel] = useState("Matt Grey");
    const [year, setYear] = useState("Matt Grey");

    return <>
        <h1>My Scooter </h1>
        <p>Color: {color}</p>
        <p>Brand: {brand}</p>
        <p>Model: {model}</p>
        <p>Year: {year}</p>
    </>
}

export default Scooter
