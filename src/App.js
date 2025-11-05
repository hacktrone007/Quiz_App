import React, { useState } from 'react';
import './App.css';
import Header from './Components/Header';
import ResultPage from './Components/ResultPage';
import QuestionCard from './Components/QuestionCard';
import CategorySelection from './Components/CategorySelection';

const App = () => {
  const [score, setScore] = useState(0);
  const [category, setCategory] = useState('9');
  const [difficulty, setDifficulty] = useState('easy');
  const [showResult, setShowResult] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  //Shuffle answers
  const shuffleArray = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  //Fetch Questions
  const fetchQuestions = async () => {
    try {
      const res = await fetch(
        `https://opentdb.com/api.php?amount=10&category=${category}&difficulty=${difficulty}&type=multiple`
      );
      const data = await res.json();

      setQuestions(
        data.results.map((q) => ({
          question: q.question,
          options: shuffleArray([...q.incorrect_answers, q.correct_answer]),
          correct: q.correct_answer,
        }))
      );
    } catch (error) {
      console.error("Failed to fetch questions:", error);
    }
  };


  //Start Quiz
  const startQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setShowResult(false);
    fetchQuestions();
  };

  //Restart Quiz > Go back to home page
  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setShowResult(false);
    setQuestions([]); //Clears questions → goes back to CategorySelection
  };

  //Handle Answer Selection
  const handleAnswer = (selected) => {
    if (selected === questions[currentQuestion].correct) {
      setScore((prev) => prev + 1);
    }

    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="app-container">
      <Header score={score} />

      {showResult ? (
        <ResultPage
          score={score}
          total={questions.length}
          restart={restartQuiz} //Use restart here
        />
      ) : questions.length > 0 ? (
        <QuestionCard
          Question={questions[currentQuestion].question}
          Option={questions[currentQuestion].options}
          onAnswer={handleAnswer}
        />
      ) : (
        <CategorySelection
          setCategory={setCategory}
          setDifficulty={setDifficulty}
          startQuiz={startQuiz}
        />
      )}
    </div>
  );
};

export default App;
