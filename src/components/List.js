import { useState } from 'react'

function  List() {
    const[list, setList] = useState(['test1', 'test2'])
    const [count,setCount] = useState(1)
    
    function addItem() {

    }

    return <>
        <h1>List</h1>
        <button onClick={}>Add Item</button>
        <ul>{
            list.map((el, index) => <li key={index}>{el}</li>)}
        </ul>
    </>
}

export default List
