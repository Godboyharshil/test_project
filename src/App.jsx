import react from 'react'
import './App.css'
let n=0

function addValue(result,setresult){
  n++
  setresult(n)
  console.log(result)
  console.log(n)

}
function subValue(result,setresult){
  n--
  setresult(n)
  console.log(result)
  console.log(n)

}

function App() {
  let [result, setresult] = react.useState("0")
  console.log(result)
  

  return (
    <>
    <div className="Counter">
      <h1 className='bg-green-500 p-5 border-2 border-gray-300 rounded-lg'>{result}</h1>
      <button className='border-10 bg-red-500 '> bad button </button>
      <button className="bg-blue-500 text-white px-4 py-2 rounded border-2" onClick={()=>addValue(result,setresult)}>+</button>
      <button className="bg-red-500 text-white px-4 py-2 rounded border-2" onClick={()=>subValue(result,setresult)}>-</button>
    </div>
    
    </>
  )
}

export default App
