import { useState } from 'react';
import Header from './components/Header.jsx';
import UserCards from './components/UserCards.jsx';

function App() {

  const [email, setEmail] = useState(' ');

  const [name, setName] = useState(' ');

  const [password, setPassword] = useState(' ');

  const [users, setUsers] = useState ([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = {name, email, password}

    setUsers([...users, user])
    setName(' ')
    setEmail(' ')
    setPassword(' ')

    console.log(users);
  }

  return (
    <>

    <Header name = {"Jeyc"}/>

    <form onSubmit={handleSubmit} className=" flex justify-center gap-5 p-5 m-5 font-bold rounded-xl bg-black text-white shadow-black shadow-lg">

    <div>
      <h1>Email:</h1>
      <input
        className='border p-2 rounded-lg mt-5' type="text" name="email" onChange={(e) => setEmail(e.target.value)}/>

      <h3 className="ml-3 mt-5">Email: {email}</h3>

    </div>

    <div>

      <h1>Name:</h1>

      <input  className='border p-2 rounded-lg mt-5' type="text" name="name" onChange={(e) => setName(e.target.value)}/>
      
      <h3 className='ml-3 mt-5'>Name: {name}</h3>

    </div>

    <div>

      <h1>Password:</h1>

      <input className='border p-2 rounded-lg mt-5' type="text" name="password" onChange={(e) => setPassword(e.target.value)} />

      <h3 className='ml-3 mt-5'>Password: {password}</h3>

    </div>

    <button><h1 className='rounded-lg bg-blue-500 p-1.5 hover:bg-blue-950 hover:text-white'>save</h1></button>

  </form>

  {/* <p className='text-center bg-black text-white shadow-black shadow-lg p-5 m-5 rounded-lg'>“Ako si ‘{name}’, naka-Google ako sa ‘{email} ’, at ‘{password} ’ ang pass—secured pero swag.”</p> */}
<UserCards users = {users}/>

    </>
  )
}

export default App
