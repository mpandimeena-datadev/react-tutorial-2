import { useState } from 'react'

function  List() {
    const[list, setList] = useState(['test1', 'test2'])
    const [count,setCount] = useState(1)
    
    function addItem() {
        const itemName = 'Item'+count


    }

    return <>
        <h1>List</h1>
        <button onClick={addItem}>Add Item</button>
        <ul>{
            list.map((el, index) => <li key={index}>{el}</li>)}
        </ul>
    </>
}

export default List
