import React from 'react'

const ResultPage = ({score,total,restart}) => {
  return (
    <div className="result-card">
      <h2>QUIZ Completed!</h2>
      <p>Score : {score}/{total}</p>
      <button className="restart-btn" onClick={restart}>Play Again!</button>
    </div>
  )
}

export default ResultPage
