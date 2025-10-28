import React from 'react'
import Herobg from "../assets/img/hero.png"

const Hero = () => {
  return (
    <div>
        <section>
            <div className="container">
                <div className="hero_parent">
                    <div className="hero_left">
                        <h1>Track your Expenses & Save Money</h1>
                        <p>Helps you to organize your income and expenses</p>
                        <div className="hero_btns">
                            <button><a href="#">Try free demo<i class="fa-solid fa-down-long"></i></a></button>
                            <p>— Web, iOS and Android</p>
                        </div>
                    </div>

                    <div className="hero_right">
                        <img src={Herobg} alt="" />
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Hero