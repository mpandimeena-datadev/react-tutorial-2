import { useState } from 'react'

function  List() {
    const[list, setList] = useState(['test1', 'test2'])

    return <>
        <h1>List</h1>
        <ul>{
            list.map((el, index) => <li key={index}>{el}</li>)}
        </ul>
    </>
}

export default List
