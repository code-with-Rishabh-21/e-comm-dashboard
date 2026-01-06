import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Nav = () => {
  const auth = localStorage.getItem('user');
  const Navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    Navigate("/signup")
  }
  return (
    <div>
      <imag className='logo' alt='logo' src='https://www.google.com/imgres?q=virat%20kohli&imgurl=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff1%2FVirat_Kohli_in_New_Delhi_in_December_2018.jpg%2F260px-Virat_Kohli_in_New_Delhi_in_December_2018.jpg&imgrefurl=https%3A%2F%2Fsimple.wikipedia.org%2Fwiki%2FVirat_Kohli&docid=O_MAxdzrpFRCiM&tbnid=jZIms4nyio-pXM&vet=12ahUKEwjPotfp3_CKAxUEklYBHdZHAMQQM3oECDEQAA..i&w=260&h=379&hcb=2&ved=2ahUKEwjPotfp3_CKAxUEklYBHdZHAMQQM3oECDEQAA'/>


      {auth ? <ul className='nav-ul'>
        <li><Link to="/">Products</Link></li>
        <li><Link to="/add">Add Product</Link></li>
        <li><Link to="/update">Update product</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link onClick={logout} to="/signup">Logout ({JSON.parse(auth).name})</Link></li>
      </ul>
        :

        <ul className='nav-ul nav-right'>
          <li><Link to="/signup">SignUp</Link> </li>
          <li><Link to="/login">Login</Link></li>
        </ul>



      }

    </div>
  )
}

export default Nav