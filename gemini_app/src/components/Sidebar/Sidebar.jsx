import React, { useState } from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'


const Sidebar = ({
    chats,
    onNewChat,
    onOpenHelp,
    onOpenActivity,
    onOpenSettings
}) => {

    const [extended, setExtended] = useState(false)

    return (
        <div className={`sidebar ${extended ? 'expanded' : 'collapsed'}`}>
            <div className="top">
                <img onClick={() => setExtended(prev => !prev)} className='menu' src={assets.menu_icon} alt="" />
                <div className="new-chat" onClick={onNewChat}>
                    <img src={assets.plus_icon} alt="new chat" />
                    {extended ? <p>New chat</p> : null}
                </div>
                {extended && (
                    <div className="recent">
                        <p className="recent-title">Recent</p>

                        {chats.map((chat) => (
                            <div key={chat.id} className="recent-entry">
                                <img src={assets.message_icon} alt="message_icon" />
                                <p>{chat.title}</p>
                            </div>
                        ))}
                    </div>
                )}


            </div>


            <div className="bottom">
                <div className="bottom-item recent-entry" onClick={onOpenHelp}>
                    <img src={assets.question_icon} alt="question_icon" />
                    {extended ? <p>Help</p> : null}
                </div>
                <div className="bottom-item recent-entry" onClick={onOpenActivity}>
                    <img src={assets.history_icon} alt="question_icon" />
                    {extended ? <p>Activity</p> : null}
                </div>
                <div className="bottom-item recent-entry" onClick={onOpenSettings}>
                    <img src={assets.setting_icon} alt="question_icon" />
                    {extended ? <p>Settings</p> : null}
                </div>
            </div>


        </div>
    )
}

export default Sidebar
