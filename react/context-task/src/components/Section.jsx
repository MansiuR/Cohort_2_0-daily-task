import React from 'react'
import { contextValue } from '../context/Datacontext'
import { useContext } from 'react'

const Section = () => {

  const [theme, settheme] = useContext(contextValue)
  return (
    <div
    className='section'>
      <h2>Section</h2>
      <h2>{theme}</h2>
      <button onClick={()=>{
        if(theme == 'light'){
            settheme('dark')
          }else{
            settheme('light')
          }
      }}>change theme</button>
    </div>
  )
}

export default Section