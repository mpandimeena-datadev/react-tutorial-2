import { useState } from "react";

function Scooter() {
    // const [color, setColor] = useState("Matt Grey");
    // const [brand, setBrand] = useState("Honda");
    // const [model, setModel] = useState("SP 125");
    // const [year, setYear] = useState("2023");

    const [scooter, setScooter] = useState({
        color: "Matt Grey",
        brand: "Honda",
        model: "SP 125",
        year: "2023"
    });


    return <>
        <h1>My Scooter </h1>
        <p>Color: {color}</p>
        <p>Brand: {brand}</p>
        <p>Model: {model}</p>
        <p>Year: {year}</p>
    </>
}

export default Scooter
