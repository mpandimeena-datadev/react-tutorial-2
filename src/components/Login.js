import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    function onSubmit() {
        //code for checking user credentials
        //if credentials are correct, login success
        const {navigate} = useNavigate();
        navigate('/dashboard');
    }
    return <>   
        <h1>Login Page</h1>
        <button onClick={onSubmit}>Login</button>
    </>
}
