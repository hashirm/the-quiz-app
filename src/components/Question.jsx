import React from "react";
import Option from "./Option";
import Nextbutton from "./Nextbutton";
import Footer from "./Footer";
import Timer from './Timer';


export default function Question({ questions, dispatch,index,numQuestion, Answer, secondsRemaining}) {

    console.log(questions)

  return (
    <div>
        <h4>{questions.question}</h4>
        
        <Option questions={questions} dispatch={dispatch} Answer={Answer}/>
        <Footer>
          <Timer dispatch={dispatch} secondsRemaining={secondsRemaining}/>
          <Nextbutton dispatch={dispatch} Answer={Answer} index={index} numQuestion={numQuestion}/>
        </Footer>
      
    </div>
  );
}