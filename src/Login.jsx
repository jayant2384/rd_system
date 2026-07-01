import { useState } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from 'axios'; 

export default function Login(){
    const[adharno,SetAdhrno]= useState("")
    // const[name,SetName]= useState("") 
    const getAdharno=(e)=>{SetAdhrno(e.target.value)}
    // const getName=(e)=>{SetName(e.target.value)}
    
    const handleLogin=(e)=>{
      e.preventDefault();
      
      axios.get("https://rd-system-backend-apsi.onrender.com/login/"+adharno)
      .then(res=>{
        
        if(res.status === 200){
          alert("Login Sucessful !!!");
        }
        // console.log(res.data);
      }).catch(err=>{
        console.log(err.data);
        alert("Invalid Aadhar Number");
      });
    };
    return(
        <>
            <Container fluid className="d-flex justify-content-center align-items-center vh-100" 
                style={{backgroundColor : "blueviolet"}}>
             <Card className="shadow p-4" style={{ width: "450px" }}>
            <h2 className="text-center mb-4">Login</h2>
            <Form>
          <Form.Group className="mb-3">
            <Form.Label>Aadhar Number</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your Aadhar Number"
              onChange={getAdharno}
            />
            </Form.Group>

            {/* <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter User Name"
              onChange={getName}
            />
          </Form.Group> */}

          <Button variant="primary" className="w-100" onClick={handleLogin}>
            Login
          </Button>

          <p className="text-center mt-3">
            Don't have an account?{" "}
            <Link to="/signup">Signup</Link>
          </p>
        </Form>
      </Card>
    </Container>
        </>
    )
}