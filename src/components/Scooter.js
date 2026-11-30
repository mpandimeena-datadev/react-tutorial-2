import { useState } from "react";

function Scooter() {
    const [color, setColor] = useState("Matt Grey");
    const [brand, setBrand] = useState("Matt Grey");
    const [model, setModel] = useState("Matt Grey");
    const [year, setYear] = useState("Matt Grey");

    return <>
        <h1>My Scooter </h1>
        <p>Color: Red  </p>
        <p>Brand: Honda</p>
        <p>Model: SP 125</p>
        <p>Year: 2023</p>
    </>
}

export default Scooter
