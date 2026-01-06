import { useEffect, useState } from 'react';
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';

export const UpdateProduct = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [company, setCompany] = useState('');
  const params = useParams();
  const navigate=useNavigate(); 


  useEffect(() => {
    getProductDetails();
  }, [])

  const getProductDetails = async () => {
    console.log(params)
    let result = await fetch(`http://localhost:5000/product/${params.id}`,{
      headers: {
        authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`
      }
    });
    result = await result.json();
    setName(result.name)
    setPrice(result.price)
    setCategory(result.company)
    setCompany(result.company)
  }

  const updateProduct = async () => {
    console.log(name, price, category, company)
    let result = await fetch(`http://localhost:5000/product/${params.id}`, {
      method: 'Put',
      body: JSON.stringify({ name, price, category, company }),
      headers:{
        'Content-Type':"application/json",
        authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`

      }
    });
    result = await result.json()
    console.log(result)
    navigate("/")

  }

  return (
    <div className='product'>

      <h1>Update Product</h1>
      <input className='inputBox' type='text' placeholder='Enter product name' onChange={(e) => { setName(e.target.value) }} value={name} />
      {!name && <span className='invalid-input'>Enter valid name</span>}

      <input className='inputBox' type='text' placeholder='Enter product price' onChange={(e) => { setPrice(e.target.value) }} value={price} />
      {!price && <span className='invalid-input'>Enter valid price</span>}


      <input className='inputBox' type='text' placeholder='Enter product category' onChange={(e) => { setCategory(e.target.value) }} value={category} />
      {!category && <span className='invalid-input'>Enter valid category</span>}


      <input className='inputBox' type='text' placeholder='Enter product company' onChange={(e) => { setCompany(e.target.value) }} value={company} />
      {!company && <span className='invalid-input'>Enter valid company</span>}

      <button className='button' onClick={updateProduct}> Update</button>
    </div>
  )
}
