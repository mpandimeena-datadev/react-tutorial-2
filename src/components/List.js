import { useState } from 'react'

function  List() {
    const[list, setList] = useState([])

    return <>
        <h1>List</h1>
        <ul>
            <li>Item name</li>
        </ul>
    </>
}
