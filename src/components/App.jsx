import { useEffect, useReducer, useState } from 'react'
import Header from './Header'
import Main from './Main'
import Error from './Error'
import Loading from './Loading'
import DateCounter from './DateCounter'
import Question from './Question'
import StartScreen from './StartScreen'
import Progress from './Progress'
import Navbar from './Navbar'
import FinishScreen from './FinishScreen'

const SEC_PER_QUES = 30;

const initialState = {
  questions:[],

  // loading, error, ready, active, finished
  status:"loading",
  index:0,
  Answer:null,
  points:0,
  highscore:0,
  secondsRemaining:null
};

function reducer(state, action){

        console.log(action);
       switch(action.type){
        case "loading":
          return{
            ...state,
            status:"loading"
          }
        case "dataRecieved":
          return{
            ...state,
            questions:action.payload,
            status:"ready"
          }
        case "start":
          return{
            ...state,
            status:"active",
            secondsRemaining: state.questions.length * SEC_PER_QUES
          }
        case "dataFailed":
          return{
            ...state,
            status:"error",
          }
        case "newAnswer":
          const question = state.questions.at(state.index)
          console.log(question)
          return{
            ...state,
            Answer:action.payload,
            points:action.payload === question.correctOption ? state.points + 10 : state.points + 0,
          }
        case "nextQuestion":
          return{
            ...state,
            index:state.index + 1,
            Answer:null,

          }
        case "finish":
          
          return{
            ...state,
            status:"finished",
            highscore:state.points > state.highscore ? state.points : state.highscore,
          }
        case "restart":
          return{
            ...initialState,
            questions:state.questions,
            status:"ready",
          };
        case "tick":
          return {
            ...state,
            secondsRemaining:state.secondsRemaining -1,
            status:state.secondsRemaining === 0 ? "finished" : state.status
          }
        default:
          throw new Error("Action unknown");
        }
}


function App() {
  const [{questions, status, index, points, Answer, highscore, secondsRemaining}, dispatch] = useReducer(reducer, initialState);

  
  const [time, setTime] = useState(7 * 60); // 7 minutes in seconds



  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
 

  const numQuestions = questions.length;
  const maxPossiblePoints = questions.reduce((prev, curr)=>{
    
    return curr.points + prev;

  }, 0)

  const percentage = (points * maxPossiblePoints)/100;


  useEffect(()=>{

    fetch('http://localhost:8000/questions').then(res=>res.json()).then(data=> dispatch({type:"dataRecieved", payload:data} )).catch((err) => dispatch({type:'dataFailed', payload:err}));

  },[])

  return (
    <div className='app'>
      <Header/>

      <Main>
      <Progress index={index} points={points} numQuestions={numQuestions} maxPossiblePoints={maxPossiblePoints} Answer={Answer}/>
        {status == "loading" && <Loading/>}
        {status =="error" && <Error/>}
        {status == "ready" && <StartScreen numQuestions={numQuestions} dispatch={dispatch}/>}
        {status == "active" && <Question questions={questions[index]} dispatch={dispatch} index={index} numQuestion={numQuestions} Answer={Answer} secondsRemaining={secondsRemaining}/>}
        {status == "finished" && <FinishScreen points={points} percentage={percentage} maxPossiblepoints={maxPossiblePoints} highscore={highscore}  dispatch={dispatch}/> }
      </Main>
    
    </div>
  )
}

export default App
