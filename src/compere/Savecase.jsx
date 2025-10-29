import React from 'react'
import Saveimg from "../assets/img/save.png"
const Savecase = () => {
  return (
    <div>
        <section className='justjust'>
                    <div className="container">
                        <div className="real_parent">
                          
        
                        <div className="real_right">
                            <img src={Saveimg} alt="" />
                        </div>

                          <div className="real_left dop">
                            <p className='bigp'>free some cost</p>
                            <h2 className='h2'>
                             Save cost for you and family
                            </h2>
                            <p className='justp'>Tellus lacus morbi sagittis lacus in. Amet nisl at mauris enim accumsan nisi, tincidunt vel. Enim ipsum, amet quis ullamcorper eget ut.</p>
                            <button><a href="#">Learn more <i class="fa-solid fa-arrow-right"></i></a></button>
                        </div>
                        </div>
                    </div>
                </section>
    </div>
  )
}

export default Savecase