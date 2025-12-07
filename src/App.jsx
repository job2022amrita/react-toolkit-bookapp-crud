import './App.css'
import BookView from './features/book/BookView'
import CounterView from './features/counter/CounterView'



function App() {
  return (
    <>
      <h1>Counter App</h1>
      <CounterView />
      <h2>Book App CRUD Operation</h2>
      <BookView />
    </>
  )
}

export default App
