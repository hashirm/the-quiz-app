import React from 'react'

 function Option({questions, dispatch, Answer}) {
    const hasAnswered = Answer !== null;
  return (
    <div className="options">
            {questions.options.map((option, index)=>(<button key={index} className={`btn btn-option  ${ index === Answer ? 'answer':''}  ${hasAnswered ? index === questions.correctOption ? "correct": "wrong" : ""}`} onClick={() => dispatch({type:"newAnswer", payload:index})} disabled={hasAnswered}>{option}</button>))}
    </div>
  )
}

export default Option;