import { Link, NavLink}from "react-router-dom"
function Navbar(){
    return(
        <nav>
            <NavLink to="/">Home</NavLink>
            {"|"}
            <NavLink to="/about">About</NavLink>
            {"|"}
            <Link to="/students">Students</Link>
            {"|"}
            <Link to="/contact">Contact</Link>
        </nav>
    );
}
export default Navbar;