import { useState } from "react";
import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";
// import { Link } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export default function Signup(){
      const navigate = useNavigate();
      const[formData,setFormData]= useState({
        name : "",
        dob : "",
        addr : "",
        gender : "",
        occupation : "",
        rddate : "",
        rdamt: 0,
        acno:"",
        adharno: "",
        panno:"",
        nname:"",
        naddr:"",
        nadharno:"",
        npanno:"",
        agree:false
      })
      const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({
        ...formData,
        [name]: name === "rdamt" ? Number(value) : value
      });
      };
      const handleSubmit =(e)=>{
        e.preventDefault();
        const hasEmptyField = Object.entries(formData).some(
              ([key, value]) =>
                key !== "agree" &&
                value === ""
            );

            if (hasEmptyField) {
              alert("All fields are mandatory");
              return;
            }

            if (!formData.agree) {
              alert("Please accept Terms & Conditions");
              return;
            }
        
        console.log(formData)
        
        axios.post("https://rd-system-backend-apsi.onrender.com/save",formData)
        .then(res=>{
          alert("Registration Sucess........")
          console.log(res.data)
          navigate("/")
          setFormData(formData);
        })
      }
        return(
        <>
            <Container fluid className="my-4" style={{backgroundColor : "palevioletred"}}>
      <Card className="shadow p-4" style={{backgroundColor : "#F5DEB3"}}>
        <h2 className="text-center mb-4 fs-1 fw-bold">
          Recurring Deposit Registration
        </h2>
        <hr style={{ height: "4px", backgroundColor: "black", border: "none" }} />
        <Form>
          <h2 className="text-center mb-4 fs-1">Personal Details</h2>
          <Row>
              <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" 
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control type="date"
                              name="dob"
                              value={formData.dob}
                              onChange={handleChange}
                              required
                               />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control as="textarea" rows={2} 
                              name="addr"
                              value={formData.addr}
                              onChange={handleChange}
                              required
                              />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                            >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Occupation</Form.Label>
                <Form.Control type="text" 
                              name="occupation"
                              value={formData.occupation}
                              onChange={handleChange}  
                              required
                              />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>RD Date</Form.Label>
                <Form.Control type="Date" 
                              name="rddate"
                              value={formData.rddate}
                              onChange={handleChange}  
                              required
                               />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>RD Amount</Form.Label>
                <Form.Control type="number" 
                              name="rdamt"
                              value={formData.rdamt}
                              onChange={handleChange}  
                              required
                               />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Account Number</Form.Label>
                <Form.Control type="text" 
                              name="acno"
                              value={formData.acno}
                              onChange={handleChange}  
                              required
                                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Aadhar Number</Form.Label>
                <Form.Control type="text" 
                              name="adharno"
                              value={formData.adharno}
                              onChange={handleChange}  
                              required
                              />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Pan Number</Form.Label>
                <Form.Control type="text"  
                              name="panno"
                              value={formData.panno}
                              onChange={handleChange}  
                              required
                               />
              </Form.Group>
            </Col>
          </Row>

          <h2 className="text-center mb-4 fs-1">Nominee Details</h2>
          <Row>
              <Col md={6}>
              <Form.Group className="mb-3">
                  <Form.Label>Nominee Name</Form.Label>
                  <Form.Control type="text"  
                              name="nname"
                              value={formData.nname}
                              onChange={handleChange}  
                              required
                               />
              </Form.Group>
            </Col>

            
          </Row>

              <Form.Group className="mb-3">
                <Form.Label>Nominee Address</Form.Label>
                <Form.Control type="text" 
                              name="naddr"
                              value={formData.naddr}
                              onChange={handleChange}  
                              required
                                />
              </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nominee Aadhar Number</Form.Label>
                <Form.Control type="text" 
                              name="nadharno"
                              value={formData.nadharno}
                              onChange={handleChange}  
                              required
                                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nominee Pan Number</Form.Label>
                <Form.Control type="text" 
                              name="npanno"
                              value={formData.npanno}
                              onChange={handleChange}  
                              required
                                />
              </Form.Group>
            </Col>
          </Row>
          <Form.Check
          type="checkbox"
          label="I agree to the Terms & Conditions"
          name="agree"
          checked={formData.agree}
          onChange={(e) =>
          setFormData({
          ...formData,
          agree: e.target.checked
          })
          }
/>
          <Button variant="success" className="w-100" onClick={handleSubmit}>
            Register
          </Button>
        </Form>
      </Card>
    </Container>
        </>
    )
}