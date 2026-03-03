import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (email.trim() === '' || password.trim() === '') {
      setError('Please fill in both your email and password.');
      return; 
    }
    else{
      window.alert('Login successful!'); 
      setEmail('');
      setPassword('');
    } 
    setError('');
    console.log('Success! Logging in with:', email, password);

  };

  return (
    <section className='bg-[#213C51] min-h-screen flex items-center justify-center p-4'>
      <div className='bg-[#1A3042] p-8 md:p-10 rounded-xl shadow-2xl border border-[#2A4B66] w-full max-w-md'>
        
        <div className='text-center mb-8'>
          <h2 className='text-3xl font-extrabold text-white tracking-wide mb-2'>Welcome Back</h2>
          <div className='w-16 h-1 bg-[#FFD700] mx-auto rounded mb-4'></div>
          <p className='text-gray-400 text-sm'>Sign in to access your personalized news feed.</p>
        </div>

        {/* 4. Display the error message conditionally */}
        {error && (
          <div className='bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm text-center'>
            {error}
          </div>
        )}

        {/* Added noValidate to the form to disable the default browser popups */}
        <form onSubmit={handleSubmit} className='space-y-6' noValidate>
          
          <div className='flex flex-col gap-1'>
            <label className='text-sm font-semibold text-gray-300' htmlFor='email'>Email Address</label>
            <input 
              type='email' 
              id='email'
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(''); 
              }}
              className={`px-4 py-3 rounded-lg bg-[#162938] text-white focus:outline-none transition-colors border ${error && email === '' ? 'border-red-500' : 'border-gray-600 focus:border-[#FFD700]'}`}
              placeholder='name@example.com'
            />
          </div>

          <div className='flex flex-col gap-1'>
            <label className='text-sm font-semibold text-gray-300' htmlFor='password'>Password</label>
            <input 
              type='password' 
              id='password'
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(''); 
              }}
              className={`px-4 py-3 rounded-lg bg-[#162938] text-white focus:outline-none transition-colors border ${error && password === '' ? 'border-red-500' : 'border-gray-600 focus:border-[#FFD700]'}`}
              placeholder='••••••••'
            />
          </div>

          <div className='flex items-center justify-between text-sm'>
            <label className='flex items-center gap-2 text-gray-400 cursor-pointer'>
              <input type='checkbox' className='accent-[#FFD700] w-4 h-4 cursor-pointer' />
              Remember me
            </label>
            <a href='#' className='text-[#FFD700] hover:underline font-medium'>Forgot password?</a>
          </div>

          <button 
            type='submit' 
            className='w-full bg-[#FFD700] text-[#213C51] font-bold text-lg py-3 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg mt-2'
          >
            Log In
          </button>

        </form>

        <p className='text-center text-gray-400 text-sm mt-8'>
          Don't have an account? <a href='/signup' className='text-[#FFD700] hover:underline font-medium'>Sign up here</a>
        </p>

      </div>
    </section>
  );
}

export default Login;