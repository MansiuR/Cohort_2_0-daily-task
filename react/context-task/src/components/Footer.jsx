import React from 'react'
import { contextValue } from '../context/Datacontext'
import { useContext } from 'react'

const Footer = () => {

  const [theme, settheme] = useContext(contextValue)
  return (
    <div>
      <h2>Footer</h2>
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

export default Footer