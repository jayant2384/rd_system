// import Login from './Login';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Dashboard from './Dashboard';
import Signup from "./Signup";
import { useEffect } from "react";
import Lenis from "lenis";

export default function App(){
          useEffect(() => {
            const lenis = new Lenis();

            function raf(time) {
              lenis.raf(time);
              requestAnimationFrame(raf);
            }

            requestAnimationFrame(raf);

            return () => {
              lenis.destroy();
            };
          }, []);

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