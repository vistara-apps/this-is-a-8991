import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Recommendations from './pages/Recommendations'
import Discovery from './pages/Discovery'
import Scheduler from './pages/Scheduler'
import { UserProvider } from './contexts/UserContext'
import { GameProvider } from './contexts/GameContext'

function App() {
  return (
    <UserProvider>
      <GameProvider>
        <div className="min-h-screen bg-bg text-text-primary">
          <AppShell>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/discovery" element={<Discovery />} />
              <Route path="/scheduler" element={<Scheduler />} />
            </Routes>
          </AppShell>
        </div>
      </GameProvider>
    </UserProvider>
  )
}

export default App