import React from 'react'
import Facebook from "../assets/img/facebook.png"
import Google from "../assets/img/google.png"
import Cocacola from "../assets/img/cocacola.png"
import Linkedin from "../assets/img/linkedin.png"
import Samsung from "../assets/img/samsung.png"
const Brand = () => {
  return (
    <div>
        <section>
            <div className="container">
                <div className="brand_parent">
                    <img src={Facebook} alt="" />
                    <img src={Google} alt="" />
                    <img src={Cocacola} alt="" />
                    <img src={Linkedin} alt="" />
                    <img src={Samsung} alt="" />
                </div>
            </div>
        </section>
    </div>
  )
}

export default Brand