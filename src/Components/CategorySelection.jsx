import React from 'react'

const CategorySelection = ({setCategory,setDifficulty,startQuiz}) => {
  return (
    <div className="category-card">
        <h2 class="quiz-subtitle">Pick Your Challenge!</h2>

{/* start category selection */}
      <label class="quiz-label">Select Category : <br></br><br></br>
        <select className="select-box" onChange={(e) => setCategory(e.target.value)}>
            <center>
            <option className="select-opn" value={'20'}>Mythology</option>
            <option className="select-opn" value={'18'}>Computer Science</option>
            <option className="select-opn" value={'21'}>Sports</option>
            <option className="select-opn" value={'23'}>History</option>
            <option className="select-opn" value={'9'}>General Knowledge</option>
            <option className="select-opn" value={'25'}>Art</option>
            </center>
        </select>
      </label>
      <br></br>
      <br></br>
{/* start difficulty selection */}
      <label class="quiz-label"> Select Difficulty : <br></br><br></br>
        <select className="select-box" onChange={(e) => setDifficulty(e.target.value)}>
          <center>
            <option className="select-opn" value={'easy'}>Easy</option>
            <option className="select-opn" value={'medium'}>Medium</option>
            <option className="select-opn" value={'hard'}>Hard</option>
            </center>
        </select>
      </label>
{/* button */}
        <button  className="start-btn" onClick={startQuiz}>Start Quiz</button>
    </div>
  )
}

export default CategorySelection
