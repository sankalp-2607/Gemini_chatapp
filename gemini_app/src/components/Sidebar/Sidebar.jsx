import React, { useState } from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { sonte } from 'react'

const Sidebar = () => {

    const [extended, setExtended] = useState(false)

    return (
        <div className='sidebar'>
            <div className="top">
                <img onClick={()=> setExtended(prev=>!prev)} className='menu' src={assets.menu_icon} alt="" />
                <div className="new-chat">
                    <img src={assets.plus_icon} alt="erorr" />
                    {extended ? <p>New chat</p> : null}
                </div>
                {extended ? <div className="recent">
                    <p className="recent-title">Recent</p>
                    <div className="recent-entry">
                        <img src={assets.message_icon} alt="message_icon" />
                        <p>What is react ....</p>
                    </div>
                </div> : null}

            </div>


            <div className="bottom">
                <div className="bottom-item recent-entry">
                    <img src={assets.question_icon} alt="question_icon" />
                    {extended?<p>Help</p>:null}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.history_icon} alt="question_icon" />
                    {extended?<p>Activity</p>:null}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.setting_icon} alt="question_icon" />
                    {extended?<p>Settings</p>:null}
                </div>
            </div>


        </div>
    )
}

export default Sidebar
