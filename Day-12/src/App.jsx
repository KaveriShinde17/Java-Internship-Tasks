import { BrowserRouter, Routes, Route }
from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Students from "./pages/Students";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import StudentDetails from "./pages/StudentDetails";

function App(){
  return(
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/"element={<Home />}/>
        <Route path="/about"element={<About />}/>
        <Route path="/students"element={<Students/>}/>
        <Route path="/students/:id"element={<StudentDetails />}/>
        <Route path="/contact"element={<Contact />}/>
        <Route path="*"element={<NotFound />}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
