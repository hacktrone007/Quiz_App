import React, { useState, useEffect } from 'react';
import './app.css';

const questionsData = [
  {
    question: "What is the capital of France?",
    correct_answer: "Paris",
    incorrect_answers: ["London", "Rome", "Berlin"]
  },
  {
    question: "Which planet is known as the Red Planet?",
    correct_answer: "Mars",
    incorrect_answers: ["Venus", "Jupiter", "Saturn"]
  },
  {
    question: "Which language is primarily used for web development?",
    correct_answer: "JavaScript",
    incorrect_answers: ["Python", "C++", "Java"]
  }
];

function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [shuffledOptions, setShuffledOptions] = useState([]);

  useEffect(() => {
    shuffleOptions();
  }, [currentQ]);

  const shuffleOptions = () => {
    const options = [
      ...questionsData[currentQ].incorrect_answers,
      questionsData[currentQ].correct_answer
    ].sort(() => Math.random() - 0.5); // Randomize options
    setShuffledOptions(options);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);

    if(option === questionsData[currentQ].correct_answer){
      setScore(score + 1);
    }

    setTimeout(() => {
      if(currentQ + 1 < questionsData.length){
        setCurrentQ(currentQ + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 500);
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQ(0);
    setSelectedOption(null);
    setShowResult(false);
  };

  return (
    <div className="app-container">
      {!showResult ? (
        <div className="question-card">
          <h2>{questionsData[currentQ].question}</h2>
          {shuffledOptions.map((option, index) => (
            <button
              key={index}
              className="option-btn"
              style={{
                background: selectedOption === option
                  ? option === questionsData[currentQ].correct_answer
                    ? 'linear-gradient(135deg, #36d1dc, #5b86e5)'
                    : 'linear-gradient(135deg, #ff758c, #ff7eb3)'
                  : '',
                color: selectedOption === option ? '#fff' : '',
              }}
              onClick={() => handleOptionClick(option)}
              disabled={!!selectedOption}
            >
              {option}
            </button>
          ))}
          <button className="question-card-s" onClick={() => handleOptionClick(selectedOption || '')}>
            Next
          </button>
        </div>
      ) : (
        <div className="result-card">
          <h2>Your Score: {score} / {questionsData.length}</h2>
          <button className="restart-btn" onClick={restartQuiz}>Restart Quiz</button>
        </div>
      )}
    </div>
  );
}

export default App;
