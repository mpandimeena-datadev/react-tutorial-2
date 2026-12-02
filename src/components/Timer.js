import { useEffect } from "react"

function Timer() {
    useEffect(() => {console.log('Screen Rendered!')}, [])

    return <h1>I have rendered count items!</h1>
    
}