import React from 'react'

export default function Progress({index, points, numQuestions, Answer, maxPossiblePoints}) {
  return (
    <header className='progress'>
      <progress max={numQuestions} value={index + Number(Answer !== null)} />

        <p>Questions <strong>{index+1}</strong> / 15</p>
        <p> <strong>{points}</strong> / {maxPossiblePoints}</p>

        
    </header>
  )
}
