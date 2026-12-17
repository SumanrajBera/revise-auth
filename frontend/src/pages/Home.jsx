import React from 'react'
import { useSelector } from 'react-redux'

const Home = () => {
  const { username } = useSelector(state => state.auth)

  return (
    <main className="home-page">
      <nav className="navbar">
        <h2>MyApp</h2>
        <button className="logout-btn">Logout</button>
      </nav>

      <section className="welcome-section">
        <span className="welcome-tag">YOUR DASHBOARD</span>

        <h1>
          Welcome back,
          <span>{username ? username : "anonymous"}!</span>
        </h1>

        <p>
          Glad to have you here.
          You're all set and ready to go.
        </p>

        <div className="profile-card">
          <h3>Your Profile</h3>
          <span>USERNAME</span>
          <h4>@{username}</h4>
        </div>
      </section>
    </main>
  )
}

export default Home