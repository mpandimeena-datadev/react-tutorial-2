import { useState } from "react";

function Scooter() {
    const [color, setColor] = useState("Matt Grey");
    const [brand, setBrand] = useState("SP 125");
    const [model, setModel] = useState("SP 125");
    const [year, setYear] = useState("2023");

    return <>
        <h1>My Scooter </h1>
        <p>Color: {color}</p>
        <p>Brand: {brand}</p>
        <p>Model: {model}</p>
        <p>Year: {year}</p>
    </>
}

export default Scooter
