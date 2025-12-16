import React, { useEffect } from 'react'
import { useState } from 'react';
import {loginUser} from '../../services/authService'
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const navigate = useNavigate();

    useEffect(()=>{
        const token = localStorage.getItem('token');
        if(token){
            navigate('/dashboard')
        }
    },[navigate])

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
            const data = await loginUser(email, password);
            setMessage("Login Succesfully");
            console.log("User info: ", data);
            localStorage.setItem("token", data.token); // storing token coming from backend in local storage. this saves the token in the browser even after refresh
            console.log("User token: ", data.token);
            navigate('/dashboard'); // this will redirect to dashboard page

        } catch (error) {
            setMessage(error.message || "error occured while logging in");
            console.log(error.message || "Something went wrong");
        }
    };

  return (
    <div className='bg-gray-900 min-h-screen text-white flex justify-center items-center'>
        <form className=' bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md'
        onSubmit={handleSubmit}
        >
            <h2 className='text-3xl font-semibold mb-6 text-center'>Sign in to Postman</h2>

            <input type="email"
             placeholder='Email'
             className='w-full p-2 mb-4 bg-gray-700 rounded'
             value={email}
             onChange = {(e)=> setEmail(e.target.value)}
             required
            />
            
            <input type="password"
             placeholder='Password'
             className='w-full p-2 mb-4 bg-gray-700 rounded'
             value={password}
             onChange = {(e)=> setPassword(e.target.value)}
             required
            />
            
            <button
            type='submit'
            className='w-full bg-blue-600 hover:bg-blue-700 py-2 rounded'
            >
                Login
            </button>

            {message && <p className='mt-4 text-center'>{message}</p>}

        </form>
    </div>
  )
}

export default Login