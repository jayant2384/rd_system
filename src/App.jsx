// import Login from './Login';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Dashboard from './Dashboard';
import Signup from "./Signup";


export default function App(){
  return(
    <>
      <Router>
      <Routes>
        {/* <Route path="/" element={<Login/>} />*/}
        <Route path="/" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} /> 

      </Routes>
      </Router>
    </>
  )
}