import React from 'react'
import Logo from "../assets/img/biglogo.png"
const Header = () => {
  return (
    <div>
        <header>
            <div className="container">
                <nav className='navbar'>
                    <nav>
                       <img src={Logo} alt="" /> 
                    </nav>

                    <nav>
                        <ul>
                            <li><a href="#">Features</a></li>
                            <li><a href="#">About us</a></li>
                            <li><a href="#">Pricing</a></li>
                            <li><a href="#">Feedback</a></li>
                        </ul>
                    </nav>

                    <nav>
                        <button className='hrbtn'><a href="#">Request a demo</a></button>
                    </nav>
                </nav>
            </div>
        </header>






    </div>
  )
}

export default Header