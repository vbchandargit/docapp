import React, { useState } from 'react'
import './Auth.css'
import { NavLink, useNavigate } from 'react-router'
import toast from 'react-hot-toast';

const Register = () => {
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        try {
            console.log('register ==>', name, email, password)
            toast.success('Registration success')
            navigate('/login')
            setName('')
            setEmail('')
            setPassword('')
            } catch (error) {
            console.log(error)
            toast.error(error)
        }
    };
    
  return (
    <>
      <div className="auth-container">
        <div className='card'>
        <h2>Register an account</h2>
        <div className="form-group mb-3">
            <input 
                type="text"
                placeholder='Enter your name'
                value={name}
                onChange={(e) => setName(e.target.value)}     />
        </div>
        <div className="form-group mb-3">
            <input 
                type="email"
                placeholder='Enter your email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}     />
        </div>
        <div className="form-group mb-3">
            <input 
                type="password"
                placeholder='Enter your password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}     />
        </div>
        <button className='btn btn-success' disabled = {!name || !email || !password} onClick={handleSubmit}> 
            Register </button>
        <p> 
            Already an user?  <NavLink to='/login'>   Login here </NavLink>
        </p>
      </div>
    </div>
    </>
  )
}

export default Register
