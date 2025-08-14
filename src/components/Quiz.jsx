import React, { useRef, useState } from 'react';
import './Quiz.css';
import { data } from '../Assets/data';

const Quiz = () => {
  let [index, setindex] = useState(0);
  let [question, setquestion] = useState(data[0]);
  let [lock, setlock] = useState(false);
  let [score, setscore] = useState(0);
  let [result, setresult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  let option_array = [option1, option2, option3, option4];

  const check = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setscore(prev => prev + 1);
      } else {
        e.target.classList.add("Wrong");
        option_array[question.ans - 1].current.classList.add("correct");
      }
      setlock(true);
    }
  };

  const next = () => {
    if (lock) {
      if (index === data.length - 1) {
        setresult(true);
        return;
      }

      const nextIndex = index + 1;
      setindex(nextIndex);
      setquestion(data[nextIndex]);
      setlock(false);

      option_array.forEach((option) => {
        option.current.classList.remove("Wrong");
        option.current.classList.remove("correct");
      });
    }
  };

const reset = () => {
  setindex(0);
  setquestion(data[0]);
  setscore(0);
  setlock(false);
  setresult(false);

  option_array.forEach((option) => {
    if (option.current) {
      option.current.classList.remove("Wrong");
      option.current.classList.remove("correct");
    }
  });
};

  return (
    <div className='container'>
      <h1>Quiz App</h1>
      <hr />
      {result ? (
        <>
          <h2>Your Score: {score} / {data.length}</h2>
          <button onClick={reset} className='btn'>Reset</button>
        </>
      ) : (
        <>
          <h2>{index + 1}. {question.question}</h2>
          <ul>
            <li ref={option1} onClick={(e) => check(e, 1)}>{question.option1}</li>
            <li ref={option2} onClick={(e) => check(e, 2)}>{question.option2}</li>
            <li ref={option3} onClick={(e) => check(e, 3)}>{question.option3}</li>
            <li ref={option4} onClick={(e) => check(e, 4)}>{question.option4}</li>
          </ul>
          <button onClick={next}>Next</button>
          <div className="index">{index + 1} out of {data.length} Questions</div>
        </>
      )}
    </div>
  );
};

export default Quiz;
