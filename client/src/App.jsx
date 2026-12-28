import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Auth from './pages/Auth'
import { setUserData } from './redux/userSlice'

export const ServerUrl = "http://localhost:8000"

function App() {
  const dispatch = useDispatch()
  useEffect(()=>{
    const getUser = async (params) => {
      try {
        const result = await axios.get(ServerUrl + "/api/user/current-user",{withCredentials:true})
        dispatch(setUserData(result.data))
      } catch (error) {
        console.log(error)
        diaptch(setUserData(null))
      }
      
    }
    getUser()
  },[])
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/auth' element={<Auth/>} />

    </Routes>
  )
}

export default App
