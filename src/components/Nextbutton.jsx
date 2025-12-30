import React from 'react'

export default function Nextbutton({dispatch,index,numQuestion, Answer}) {
  
    if(Answer === null) return null;
    if(index < numQuestion-1){
        return <button className='btn btn-ui' onClick={()=>dispatch({type:"nextQuestion", Answer: null})}>Next</button>
    }
    else{
        return <button className='btn btn-ui' onClick={() => dispatch({type:"finish"})}>Finish</button>
    }
  
}
