import React from 'react'

const Header = ({score}) => {
  return (
    <div className='header'>
      <h1 class="quiz-title">Quizzy Arena!</h1>
      <p>Score : {score}</p>
    </div>
  )
}

export default Header
