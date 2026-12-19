
import { useEffect } from 'react'
import './App.css'

function App() {
  
  useEffect(()=>{

 window.electron.subscribeStatic((stats)=>{
    console.log(stats)
})


  }, [])

  return (
    <>
      <section id="center">
        
        <div>
          <h1>karan</h1>
          <h2>samrat</h2>
          <h1>Get started</h1>
          
        </div>
      
      </section>

      <div className="ticks"></div>

     
     
    </>
  )
}

export default App
