import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Table, Card, Row, Col, Navbar, Nav, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import logo from './assets/UmangLogo.png';
import { FaTrashAlt } from "react-icons/fa";
import { BiSolidBookAdd } from "react-icons/bi";
import { IoEyeSharp } from "react-icons/io5";
import { GrUpdate } from "react-icons/gr";
import { HiUserAdd } from "react-icons/hi";
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

export default function Dashboard() {
    const [loading, setLoading] = useState(true);


    const [showPassbook, setShowPassbook] = useState(false);
    const [passbook, setPassbook] = useState({
        rid: "",
        rddate: "",
        rdamt: "",
        lday: 0,
        famt: 0
    });
    const handlePassbookClose = () => {
        setShowPassbook(false);
    };

    const handlePassbookShow = (user) => {
        setPassbook({
            rid: user.rid,
            rddate: "",
            rdamt: user.rdamt,
            lday: 0,
            famt: 0
        });

        setShowPassbook(true);
    };
    const handlePassbookChange = (e) => {
        const { name, value } = e.target;

        const updated = {
            ...passbook,
            [name]: value
        };

        // Automatically calculate fine
        if (name === "lday") {
            updated.famt = Number(value) * 50;
        }

        setPassbook(updated);
    };
    const handleSavePassbook = () => {

        axios.post("https://rd-system-backend-apsi.onrender.com/psave", passbook)
            .then(res => {

                alert("Passbook Entry Saved Successfully");

                console.log(res.data);

                setShowPassbook(false);

            })
            .catch(err => {
                console.log(err);
                alert("Something went wrong!");
            });

    };


    //passbook details modal
    const [showEntries, setShowEntries] = useState(false);

    const [userDetails, setUserDetails] = useState({
        rid: "",
        name: ""
    });
    const [entries, setEntries] = useState([]);

    const handleViewEntries = (rid) => {
        axios.get("https://rd-system-backend-apsi.onrender.com/puser/" + rid)
            .then(res => {
                console.log(res.data)
                setEntries(res.data);

                setUserDetails({
                    rid: res.data[0].rid,
                    name: res.data[0].name
                });

                setShowEntries(true);
            }).catch(err => {
                console.log(err.data)
                alert("No Passbook Entry found!!!!")
            })

    };

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    // const handleShow = () => setShow(true);

    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const handleDelete = (rid) => {

        axios.delete("https://rd-system-backend-apsi.onrender.com/del/" + rid)
            .then(res => {
                alert("Deleted Record Successfully !!! ")
                rduser();
                console.log(res.data)
            })
        axios.delete("https://rd-system-backend-apsi.onrender.com/psbkdlt/"+rid)
        .then(res=>{
            console.log(res.data)
            psuser();
        })
        
    }
    // const rduser = () => {
    //     axios.get("https://rd-system-backend-apsi.onrender.com/rduser")
    //         .then(res => {
    //             setUsers(res.data);
    //         })
    //         .catch(err => {
    //             console.log(err);
    //         });
    // }

    const rduser = async (retry = 3) => {
        try {

            const res = await axios.get(
                "https://rd-system-backend-apsi.onrender.com/rduser",
                {
                    timeout: 60000
                }
            );

            setUsers(res.data);
            setLoading(false);

        } catch (err) {

            if (retry > 0) {

                console.log(`Server sleeping... Retrying (${retry} left)`);

                setTimeout(() => {
                    rduser(retry - 1);
                }, 5000);

            } else {

                console.error(err);
                setLoading(false);

            }

        }
    };
    const [fineAmount, setFineAmount] = useState(0);
    const psuser = () => {
        axios.get("https://rd-system-backend-apsi.onrender.com/passbook_dtl")
            .then(res => {
                setFineAmount(res.data);
            })
            .catch(err => {
                console.log(err);
            });
    }

    const [updateData, setUpdateData] = useState({
        rid: "",
        name: "",
        addr: "",
        dob: "",
        gender: "",
        occupation: "",
        acno: "",
        adharno: "",
        panno: "",
        nname: "",
        naddr: "",
        nadharno: "",
        npanno: "",
        rdamt: 0
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUpdateData({
            ...updateData,
            [name]: value
        });
    };
    const handleEdit = (user) => {
        setUpdateData(user);
        setShow(true);
    };
    const handleUpdate = () => {
        axios.put("https://rd-system-backend-apsi.onrender.com/updt", updateData)
            .then(res => {
                alert("Updated Successfully")
                setShow(false)
                console.log(res.data)
                rduser();
            })
    };
    
    useEffect(() => {
        rduser();
        psuser();
    }, []);
    if (loading) {
        return (
            <div
                className="d-flex flex-column justify-content-center align-items-center bg-light"
                style={{ height: "100vh" }}
            >
                <div
                    className="spinner-border text-warning"
                    style={{
                        width: "5rem",
                        height: "5rem"
                    }}
                />

                <h2 className="mt-4 fw-bold text-primary">
                    Umang Fine Investment Solutions
                </h2>

                <p className="text-muted mt-2">
                    Please wait while we wake up the server...
                </p>

                <p className="text-secondary">
                    First visit may take up to minute.
                </p>
            </div>
        );
    }
    return (
        <>
            <Modal
                show={showPassbook}
                onHide={handlePassbookClose}
                centered
                size="lg"
            >
                <Modal.Header
                    closeButton
                    className="bg-primary text-white"
                >
                    <Modal.Title className="fw-bold">
                        📒 RD Passbook Entry
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>

                    <Row>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">
                                    RD User ID
                                </Form.Label>
                                <Form.Control
                                    type="number"
                                    name="rid"
                                    value={passbook.rid}
                                    readOnly
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">
                                    RD Date
                                </Form.Label>
                                <Form.Control
                                    type="date"
                                    name="rddate"
                                    value={passbook.rddate}
                                    onChange={handlePassbookChange}
                                />
                            </Form.Group>
                        </Col>

                    </Row>

                    <Row>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">
                                    RD Amount
                                </Form.Label>
                                <Form.Control
                                    type="number"
                                    name="rdamt"
                                    value={passbook.rdamt}
                                    readOnly
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">
                                    Late Days
                                </Form.Label>
                                <Form.Control
                                    type="number"
                                    name="lday"
                                    value={passbook.lday}
                                    onChange={handlePassbookChange}
                                />
                            </Form.Group>
                        </Col>

                    </Row>

                    <Row>

                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-semibold">
                                    Fine Amount
                                </Form.Label>
                                <Form.Control
                                    type="number"
                                    name="famt"
                                    value={passbook.famt}
                                    readOnly
                                />
                            </Form.Group>
                        </Col>

                    </Row>

                </Modal.Body>

                <Modal.Footer>

                    <Button
                        variant="outline-secondary"
                        onClick={() => setShowPassbook(false)}
                    >
                        Close
                    </Button>

                    <Button
                        variant="success"
                        onClick={handleSavePassbook}
                    >
                        💾 Save Entry
                    </Button>

                </Modal.Footer>

            </Modal>


            {/*Update Rd User Modal Form */}
            <Modal
                size="xl"
                show={show}
                onHide={handleClose}
                aria-labelledby="example-modal-sizes-title-lg"
                scrollable
            >
                <Modal.Header
                    closeButton
                    style={{
                        backgroundColor: "#6f42c1",
                        color: "white"
                    }}
                >
                    <Modal.Title
                        className="fw-bold"
                        id="example-modal-sizes-title-lg"
                    >
                        Update RD User
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body style={{
                    maxHeight: "70vh",
                    overflowY: "auto"
                }}>
                    {/* Personal Details */}
                    <h5 className="bg-primary text-white p-2 rounded">
                        Personal Details
                    </h5>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={updateData.name}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Date of Birth</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="dob"
                                    value={updateData.dob}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Address</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={2}
                            name="addr"
                            value={updateData.addr}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Gender</Form.Label>
                                <Form.Select
                                    name="gender"
                                    value={updateData.gender}
                                    onChange={handleChange}
                                >
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Occupation</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="occupation"
                                    value={updateData.occupation}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <hr />

                    {/* RD Details */}
                    <h5 className="bg-success text-white p-2 rounded">
                        RD Details
                    </h5>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Account Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="acno"
                                    value={updateData.acno}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>RD Amount</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="rdamt"
                                    value={updateData.rdamt}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Aadhar Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="adharno"
                                    value={updateData.adharno}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>PAN Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="panno"
                                    value={updateData.panno}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <hr />

                    {/* Nominee Details */}
                    <h5 className="bg-warning text-dark p-2 rounded">
                        Nominee Details
                    </h5>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Nominee Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="nname"
                                    value={updateData.nname}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Nominee Aadhar</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="nadharno"
                                    value={updateData.nadharno}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Nominee Address</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={2}
                            name="naddr"
                            value={updateData.naddr}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Nominee PAN</Form.Label>
                        <Form.Control
                            type="text"
                            name="npanno"
                            value={updateData.npanno}
                            onChange={handleChange}
                        />
                    </Form.Group>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                    <Button variant="primary" onClick={handleUpdate}>
                        Update User
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Passbook detail Modal*/}
            <Modal
                show={showEntries}
                onHide={() => setShowEntries(false)}
                size="xl"
            >
                <Modal.Header
                    closeButton
                    className="bg-info text-dark"
                >
                    <Modal.Title className="fw-bold">
                        Passbook Entries Details
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>

                    {/* User Details */}

                    <Card className="mb-3 shadow-sm">
                        <Card.Body>

                            <Row>

                                <Col md={6}>
                                    <h5>
                                        <strong>RID :</strong> {userDetails.rid}
                                    </h5>
                                </Col>

                                <Col md={6}>
                                    <h5>
                                        <strong>Name :</strong> {userDetails.name}
                                    </h5>
                                </Col>

                            </Row>

                        </Card.Body>
                    </Card>

                    {/* Passbook Table */}

                    <Table
                        striped
                        bordered
                        hover
                        responsive
                        className="text-center"
                    >

                        <thead className="table-dark">

                            <tr>
                                <th>PID</th>
                                <th>RID</th>
                                <th>RD Date</th>
                                <th>RD Amount</th>
                                <th>Late Days</th>
                                <th>Fine</th>
                            </tr>

                        </thead>

                        <tbody>

                            {entries.map((e) => (

                                <tr key={e.pid}>

                                    <td>{e.pid}</td>
                                    <td>{e.rid}</td>
                                    <td>{e.rddate}</td>
                                    <td>₹ {e.rdamt}</td>
                                    <td>{e.lday}</td>
                                    <td>₹ {e.famt}</td>

                                </tr>

                            ))}

                        </tbody>

                    </Table>

                </Modal.Body>

                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={() => setShowEntries(false)}
                    >
                        Close
                    </Button>

                </Modal.Footer>

            </Modal>

            <Container fluid className="py-4 bg-secondary min-vh-100 ">
                <Navbar bg="dark" variant="dark" expand="lg" className="shadow">
                    <Container fluid>

                        <Navbar.Brand className="d-flex align-items-center">
                            <img
                                src={logo}
                                alt="Logo"
                                width="60"
                                height="60"
                                className="me-2"
                            />

                            <div>
                                <h4 className="mb-0 fw-bold text-warning d-none d-md-block">
                                    Umang Fine Investment Solution
                                </h4>

                                <h6 className="mb-0 fw-bold text-warning d-md-none">
                                    Umang Fine Investment Solution
                                </h6>
                            </div>
                        </Navbar.Brand>

                        <Nav className="ms-auto">

                            <Button
                                variant="warning"
                                onClick={() => navigate("/signup")}
                                size="lg"
                            >
                                Add New User <h4><HiUserAdd /></h4>
                            </Button>

                        </Nav>

                    </Container>
                </Navbar>

                <Card className="shadow-lg border-5-grey bg-dark">

                    <Card.Header
                        className="text-white text-center fs-4 fw-bold"
                        style={{ backgroundColor: "#0d6efd" }}
                    >
                        RD User Dashboard
                    </Card.Header>

                    <Card.Body>

                        <div className="table-responsive">

                            <Row className="mb-4 justify-content-evenly">

                                <Col md={4}>
                                    <Card bg="primary" text="white">
                                        <Card.Body>
                                            <h5>Total Users</h5>
                                            <h2>{users.length}</h2>
                                        </Card.Body>
                                    </Card>
                                </Col>

                                <Col md={4}>
                                    <Card bg="success" text="white">
                                        <Card.Body>
                                            <h5>Total RD Amount</h5>
                                            <h2>
                                                ₹ {users.reduce((sum, u) => sum + u.rdamt, 0)}
                                            </h2>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col md={4}>
                                    <Card bg="warning" text="white">
                                        <Card.Body>
                                            <h5>Total Fine Amount</h5>
                                            <h2>
                                                ₹ {fineAmount}
                                            </h2>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                            <Table
                                responsive
                                striped
                                bordered
                                hover
                                className="align-middle text-center"
                            >

                                <thead className="table-dark">

                                    <tr>
                                        <th>RID</th>
                                        <th>Name</th>
                                        <th>Address</th>
                                        <th>DOB</th>
                                        <th>Gender</th>
                                        <th>RD Date</th>
                                        <th>RD Amount</th>
                                        <th>Occupation</th>
                                        <th>Account No</th>
                                        <th>Aadhar No</th>
                                        <th>PAN No</th>
                                        <th>Nominee Name</th>
                                        <th>Nominee Address</th>
                                        <th>Nominee Aadhar</th>
                                        <th>Nominee PAN</th>
                                        <th>Agree</th>
                                        <th>Action</th>
                                        <th>Passbook</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {users.map((u) => (

                                        <tr key={u.rid}>

                                            <td>{u.rid}</td>
                                            <td>{u.name}</td>
                                            <td>{u.addr}</td>
                                            <td>{u.dob}</td>
                                            <td>{u.gender}</td>
                                            <td>{u.rddate}</td>
                                            <td>₹ {u.rdamt}</td>
                                            <td>{u.occupation}</td>
                                            <td>{u.acno}</td>
                                            <td>{u.adharno}</td>
                                            <td>{u.panno}</td>
                                            <td>{u.nname}</td>
                                            <td>{u.naddr}</td>
                                            <td>{u.nadharno}</td>
                                            <td>{u.npanno}</td>
                                            <td>
                                                {u.agree ? "✅" : "❌"}
                                            </td>
                                            <td>
                                                <div className="d-flex flex-wrap gap-2 justify-content-center">
                                                    <Button variant="warning" onClick={() => handleEdit(u)}><GrUpdate /></Button>
                                                    <Button variant="danger" onClick={() => handleDelete(u.rid)}><FaTrashAlt /></Button>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="d-flex flex-wrap gap-2 justify-content-center">
                                                    <Button variant="success" onClick={() => handlePassbookShow(u)}><BiSolidBookAdd /></Button>
                                                    <Button variant="info" onClick={() => handleViewEntries(u.rid)}><IoEyeSharp /></Button>
                                                </div>
                                            </td>
                                        </tr>

                                    ))}

                                </tbody>

                            </Table>

                        </div>

                    </Card.Body>

                </Card>
                <Container fluid className="my-5 px-2 px-md-5">

                    <Card className="shadow-lg border-0">

                        <Card.Header className="bg-primary text-white fw-bold fs-4">
                            Terms & Conditions
                        </Card.Header>

                        <Card.Body>

                            <ol className="fs-5">

                                <li>
                                    The RD installment must be deposited every month.
                                </li>

                                <li>
                                    Depositing the monthly RD installment regularly is mandatory.
                                    If the installment is delayed, a fine of <strong>₹50 per late day</strong> will be charged.
                                </li>

                                <li>
                                    Once opened, the RD account cannot be closed before completing
                                    12 months. If it is closed earlier, only <strong>50%</strong> of the deposited amount will be refunded.
                                </li>

                                <li>
                                    Loan facilities are available only to RD account holders whose
                                    RD account has been active for at least <strong>6 months</strong>.
                                </li>

                                <li>
                                    Two guarantors are mandatory for availing a loan.

                                    <ul className="mt-2">
                                        <li>RD ₹1,000 → Loan up to ₹10,000</li>
                                        <li>RD ₹2,000 → Loan up to ₹20,000</li>
                                        <li>RD ₹3,000 or above → Loan up to ₹30,000 – ₹50,000</li>
                                    </ul>

                                </li>

                            </ol>

                        </Card.Body>

                    </Card>

                    <Card className="shadow-lg border-0 mt-4">

                        <Card.Header className="bg-success text-white fw-bold fs-4">
                            Also We Provide
                        </Card.Header>

                        <Card.Body>

                            <h4 className="text-success fw-bold">
                                💰 Loan Facility
                            </h4>

                            <p className="fs-5">
                                We provide instant personal loans to eligible RD account holders.
                                The loan amount depends on the monthly RD installment and the account
                                must be active for at least <strong>6 months</strong>.
                            </p>

                            <Table bordered hover className="text-center">

                                <thead className="table-dark">

                                    <tr>
                                        <th>Monthly RD</th>
                                        <th>Eligible Loan Amount</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    <tr>
                                        <td>₹1,000</td>
                                        <td>Up to ₹10,000</td>
                                    </tr>

                                    <tr>
                                        <td>₹2,000</td>
                                        <td>Up to ₹20,000</td>
                                    </tr>

                                    <tr>
                                        <td>₹3,000 & Above</td>
                                        <td>₹30,000 - ₹50,000</td>
                                    </tr>

                                </tbody>

                            </Table>

                        </Card.Body>

                    </Card>
                    <Card className="mt-4 shadow-lg border-0">

                        <Card.Header className="bg-dark text-white fw-bold fs-4">
                            Thank You
                        </Card.Header>

                        <Card.Body>

                            <p className="fs-5">
                                <strong>Thank you for choosing Umang Fine Investment Solutions.</strong>
                            </p>

                            <p>
                                We sincerely appreciate your trust in our services. Our goal is to
                                provide safe, reliable, and customer-friendly investment solutions.
                                We are committed to helping you achieve your financial goals through
                                disciplined savings and transparent services.
                            </p>

                            <hr />

                            <h5 className="fw-bold text-primary">
                                Customer Declaration
                            </h5>

                            <p>
                                I hereby declare that I have carefully read and understood all the
                                terms and conditions of the Recurring Deposit Scheme. I voluntarily
                                agree to participate in this scheme and confirm that all the
                                information provided by me is true and correct to the best of my
                                knowledge.
                            </p>

                            <div className="text-end mt-4">
                                <h5 className="fw-bold">
                                    — Team Umang Fine Investment Solutions
                                </h5>
                                <p className="text-muted">
                                    "Your Trust, Our Commitment"
                                </p>
                            </div>

                        </Card.Body>

                    </Card>
                </Container>
            </Container>

        </>
    );
}