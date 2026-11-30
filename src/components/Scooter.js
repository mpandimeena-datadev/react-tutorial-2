import React, { useState } from "react";

function Scooter() {
    const [color, setColor] = useState("Blue");

    return <>
        <h1>My Scooter </h1>
        <p>Color: Red  </p>
        <p>Brand: Honda</p>
        <p>Model: SP 125</p>
        <p>Year: 2023</p>
    </>
}

export default Scooter
