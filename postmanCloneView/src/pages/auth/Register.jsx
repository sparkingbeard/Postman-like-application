import React, { useState } from 'react'
import {registerUser} from '../../services/authService'

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) =>{
    e.preventDefault();
    try {
      const data = await registerUser(email, password);
      setMessage("User registered successfully");
      console.log("User: ", data);
    } catch (error) {
      setMessage(error.message || "something went wrong");
      console.log(error.message || "error occured");
    }
  }

  return (
    <div className=' bg-gray-900 min-h-screen text-white flex justify-center items-center'>
      <form className='bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md'
      onSubmit = {handleSubmit}
      >
        <h2 className='text-3xl font-semibold mb-6 text-center'>Create Postman Account</h2>

        <input type="email"
        placeholder='Email'
        className='w-full p-2 mb-4 bg-gray-700 rounded'
        value = {email} // value displays whats inside the input field, its coming from the state variable email
        onChange={(e)=> setEmail(e.target.value)} // onChange is a event handler which runs when the input value changes(when the user types).
        required //required is a html attribute which makes the field mandatory
        />

        <input type="password"
        placeholder='Password'
        className='w-full p-2 mb-4 bg-gray-700 rounded'
        value = {password}  
        onChange={(e)=> setPassword(e.target.value)}    
        required  
        />

        <button className='w-full bg-blue-600 hover:bg-blue-700 py-2 rounded'
        type='submit'>
          Register
        </button>

        {message && <p className='mt-4 text-center'>{message}</p>}
      </form>
    </div>
  )
}

export default Register