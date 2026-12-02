import { useState } from 'react'

function MyForm() {
    const [name, setName] = useState("")

    return <form>
        <label>Enter Your Name: <input type="text"/></label>
    </form>
}

export default MyForm
