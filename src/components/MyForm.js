import { useState } from 'react'

function MyForm() {
    const [name, setName] = useState("")
    // document.getElementById('textOInput').value
    return <form>
        {/* <label>Enter Your Name: <input type="text" id="textInput" /></label> */}
        <label>Enter Your Name: <input type="text" onChange={(e) => {setName (e.target) }} /></label>
    </form>
}

export default MyForm
