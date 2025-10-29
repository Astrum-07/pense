import React from 'react'
import Useimg from "../assets/img/useimg.png"
const Usejust = () => {
  return (
    <div>
            <section>
                    <div className="container">
                        <div className="real_parent">
                            <div className="real_left">
                            <p className='bigp'>Alwalys online</p>
                            <h2 className='h2'>
                                Real-time support with cloud
                            </h2>
                            <p className='justp'>Tellus lacus morbi sagittis lacus in. Amet nisl at mauris enim accumsan nisi, tincidunt vel. Enim ipsum, amet quis ullamcorper eget ut.</p>
                            <button><a href="#">Learn more <i class="fa-solid fa-arrow-right"></i></a></button>
                        </div>
        
                        <div className="real_right">
                            <img src={Useimg} alt="" />
                        </div>
                        </div>
                    </div>
                </section>
    </div>
  )
}

export default Usejust