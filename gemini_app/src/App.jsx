import React, { useState } from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import Main from './components/Main/Main'

const App = () => {

  const [chats, setChats] = useState([
    { id: 1, title: "What is React" },
    { id: 2, title: "Explain useState" }
  ])

  const handleNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat"
    }
    setChats(prev => [newChat, ...prev])
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar
        chats={chats}
        onNewChat={handleNewChat}
        onOpenHelp={() => console.log("Help")}
        onOpenActivity={() => console.log("Activity")}
        onOpenSettings={() => console.log("Settings")}
      />

      <Main />
    </div>
  )
}

export default App
