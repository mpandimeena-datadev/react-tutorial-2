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
        <p>Color: {scooter.color}</p>
        <p>Brand: {scooter.brand}</p>
        <p>Model: {scooter.model}</p>
        <p>Year: {scooter. year}</p>
    </>
}

export default Scooter
