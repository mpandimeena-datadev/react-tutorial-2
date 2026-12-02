import { useState } from 'react'

function  List() {
    const[list, setList] = useState([])

    return <>
        <h1>List</h1>
        <ul>{
            list.map(el => <li>{el}</li>)}
        </ul>
    </>
}
