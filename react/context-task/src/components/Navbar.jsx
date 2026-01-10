
import { useContext } from 'react'
import { contextValue } from '../context/Datacontext'

const Navbar = () => {

  const [theme, settheme] = useContext(contextValue)
  return (
    <div className='nav'>
      <h1>Navbar</h1>
      <h2>{theme}</h2>
      <button onClick={()=>{
        if(theme == 'light'){
            settheme('dark')
          }else{
            settheme('light')
          }
      }}
       >change theme</button>
    </div>
  )
}

export default Navbar