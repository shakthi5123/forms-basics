import { useState } from 'react'


function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Name:', name)
    console.log('Email:', email)
    console.log('Password:', password)
    alert(`Login attempt:\nName:${name}\nEmail: ${email}\nPassword: ${password}`);
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input 
        type='text'
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='enter your name'
        required
        />
        <br />
        <input
        type='email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder='enter your email'
        required
        />
        <br />
        <input 
        type='password'
        value={password}
        onChange={(e) => setPassword(e.target.value) }
        placeholder='enter your password'
        required
        />
        <br />
        <button type='submit'>Login</button>
      </form>
    </>
  )
}

export default App
