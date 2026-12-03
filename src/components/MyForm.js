import { useState } from 'react'

function MyForm() {
    const [name, setName] = useState("")
    // document.getElementById('textOInput').value
    // console.log("Current State", name)
    
    function handleSubmit(e) {
        e.preventDefault()
        console.log("Form Submitted!")
        console.log("Current State", name)
    }
    
    return <form onSubmit={handleSubmit}>
        {/* <label>Enter Your Name: <input type="text" id="textInput" /></label> */}
        <label>Enter Your Name: <input type="text" onChange={(e) => {setName (e.target.value) }} /></label>
        <input type="submit" value="Submit Form" />
    </form>
}

export default MyForm
