import React from 'react'

export default function FinishScreen({points, maxPossiblepoints ,percentage, highscore, dispatch}) {
  return (
    <div>
        <p className='result'>
            You scored <strong>{points}</strong> out of {maxPossiblepoints} ({percentage}%)
        </p>
        <p className='highscore'>
            {`Highscore: ${highscore} points`}  
        </p>

        <button className='btn btn-ui' onClick={() => dispatch({type:"restart"})}>restart</button>
    </div>
    
  )
}
