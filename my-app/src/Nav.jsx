import {Link} from "react-router-dom";

function Nav(){
    return(
        <div className="nav">
            <Link to="/Home">Home</Link>
            <Link to="/Contact">Contact</Link>
            <Link to="/About">About</Link>
        </div>

    );
}
export default Nav;