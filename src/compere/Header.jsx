import React from 'react'
import Logo from "../assets/svg/Logo.svg"
const Header = () => {
  return (
    <div>
        <header>
            <div className="container">
                <nav className='navbar'>
                    <nav className='navlogo'>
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

                    <nav className='menubar'>
                        <i class="fa-solid fa-bars"></i>
                    </nav>
                </nav>
            </div>
        </header>






    </div>
  )
}

export default Header