import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
function App() {
  
  const [jokes, setJokes] = useState([])

  useEffect(()=>{
    axios.get('/api/jokes')
    .then(res => {
      setJokes(res.data.jokes)
    })
    .catch((error) => {
      console.log('The is some error')
    })
  }, [])

  

  return (
    <>
      <h1>Hello</h1>
      <p>{jokes.length}</p>
      <ul>
        {
          jokes.map((joke) => (
            <li key= {joke.id}>Title : {joke.title} {joke.description}</li>
          ))
        }
      </ul>
    </>
  )
}

export default App
