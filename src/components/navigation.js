import React from 'react';
import {Link, useNavigate} from 'react-router-dom'



function Navbar(){
    const navigate = useNavigate();
    const [loggedIn,setloggedIn] = React.useState(!!localStorage.getItem('token'));

    React.useEffect(()=>{
        const updatelogin = ()=>{
           return setloggedIn(!!localStorage.getItem("token"));
        }
        window.addEventListener("authChanged", updatelogin);
        return ()=>(
            window.removeEventListener("authChanged", updatelogin)
        )
    },[])

    const Login = ()=>{
        navigate("/users");
    }
    const Logout =()=>{
        localStorage.removeItem('token');
        setloggedIn(false);
        navigate('/');
    }
    return(
            <nav>
                <div className="navbar">
                        <img className="logo"
                        src='https://res.cloudinary.com/dpvnxaxv4/image/upload/v1794319033/Screenshot_2026-11-10_164026_npzvuy.png'
                        alt='mosh wa Errand'/>
                    <p>Mosh wa Errands</p>
                    <Link to='/'> Home </Link>
                    <Link to='/bookErrand'> Book Errand </Link>
                    <Link to='/yourErrands'> Your Errands </Link>
                    <section>
                        { loggedIn ?
                            (
                                <span  onClick={Logout}>
                                    Logout
                                </span>  

                            ):(
                                <span   onClick={Login}>
                                    Login
                                </span>                     
                            )
                        }
                    </section>
                </div>
            </nav>
    )
}

export default Navbar;



