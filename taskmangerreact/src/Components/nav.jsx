import React, { useState } from 'react'
import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import {  useNavigate } from 'react-router-dom'
function nav() {
  const navigate = useNavigate()
const [sess,setsess]=useState('')
  const handleLOgout =()=>{
     sessionStorage.clear()
     navigate("/")
     

  }
  const token=sessionStorage.getItem("token")

  return (
    <Navbar className="shadow">
    <Container className=''>
      <Navbar.Brand href="#home">
        <i className='bx bx-task'></i>
        Task Management
      </Navbar.Brand>

     {token?<Button onClick={handleLOgout}>LogOut</Button>:null}
    </Container>
  </Navbar>
  )
}

export default nav
