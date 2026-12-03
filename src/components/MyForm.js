import { useState } from 'react'

function MyForm() {
    // const [name, setName] = useState("")
    // const [age, setAge] = useState("")
    // const [email, setEmail] = useState("")
    // const [inputs, setInputs] = useState({name: "", age: "", email: ""})
    // document.getElementById('textOInput').value
    // console.log("Current State", name)
    const [inputs, setInputs] = useState({phone: "+91 ", email: "@gmail.com", country: "India", about: "I'm A Student!"})
    
    function handleSubmit(e) {
        e.preventDefault()
        console.log("Form Submitted!")
        // console.log("Current State", name, age, email)
        console.log("Current State", inputs)
    }

    function handleChange(e) {
        const name = e.target.name
        const value = e.target.value
        setInputs((previousState) => {return {...previousState, [name]: value}})
    }

    return <form onSubmit={handleSubmit}>
        {/* <label>Enter Your Name: <input type="text" id="textInput" /></label> */}
        {/* <label>Enter Your Name: <input type="text" onChange={(e) => {setName (e.target.value) }} /></label><br />
        <label>Enter Your Age: <input type="text" onChange={(e) => {setAge (e.target.value) }} /></label><br />
        <label>Enter Your Email: <input type="text" onChange={(e) => {setEmail (e.target.value) }} /></label><br /> */}
        {/* <label>Enter Your Name: <input type="text" onChange={(e) => { setInputs ((previousState) => {return{...previousState, name: e.target.value}} ) }} /></label><br />
        <label>Enter Your Age: <input type="text" onChange={(e) => { setInputs ((previousState) => {return{...previousState, age: e.target.value}} ) }} /></label><br />
        <label>Enter Your Email: <input type="text" onChange={(e) => { setInputs ((previousState) => {return{...previousState, email: e.target.value}} ) }} /></label><br /> */}
        <label>Enter Your Name: <input type="text" name="name" onChange={handleChange} /></label><br />
        <label>Enter Your Age: <input type="text" name="age" onChange={handleChange} /></label><br />
        <label>Enter Your Email: <input type="text" name="email" onChange={handleChange} value={inputs.email} /></label><br />
        <label>Enter Your Phone Number: <input type="text" name="phone" onChange={handleChange} value={inputs.phone} /></label><br />
        <label>Enter Your Country: 
            <select name="country" onChange={handleChange} value={inputs.country} >
                <option value="">Select</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
            </select></label><br />
        <label>Enter About You: <textarea name="about" value={inputs.about} onChange={handleChange}></textarea></label><br/>
        <input type="submit" value="Submit Form" />
    </form>
}

export default MyForm
