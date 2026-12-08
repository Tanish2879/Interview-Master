import React, { useState } from 'react';
import './auth.form.scss';
import { Link } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { loading ,handleLogin } = useAuth();

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        await handleLogin({ email, password });
        navigate('/')
    }

    if(loading){
        return (<h1>Loading.....</h1>)
    }

    return (
        <main>
            <div className='form-container'>
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                    <div className='input-group'>
                        <label htmlFor='email'>Email</label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type='email'
                            id='email'
                            name='email'
                            placeholder='Enter your email'
                        />
                    </div>

                    <div className='input-group'>
                        <label htmlFor='password'>Password</label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type='password'
                            id='password'
                            name='password'
                            placeholder='Enter your password'
                        />
                    </div>
                    <button type='submit' name='login-button' className='button primary-button'>
                        Login
                    </button>
                </form>

                <p>
                    Don't have an account?<Link to='/register'>Register</Link>
                </p>
            </div>
        </main>
    );
};

export default Login;
