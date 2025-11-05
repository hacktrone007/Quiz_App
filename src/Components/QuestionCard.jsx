import React, { useState } from 'react'

const QuestionCard = ({Question,Option,onAnswer}) => {

    const [selected,setSelected] = useState('');
    const handleSubmit = () => {
        if (selected) {
            onAnswer(selected);
            setSelected('');
        }
    }

  return (
    <div className='question-card'>
      <h3>{Question}</h3>

    {Option.map((option,index) =>(
        <button key={index} className={`option-btn ${selected===option ? "selected":""}`} onClick={()=>setSelected(option)}>{option}</button>
    ))}

    <button className='question-card-s' onClick={handleSubmit}>Submit Answer</button>

    </div>  
  )
}

export default QuestionCard
