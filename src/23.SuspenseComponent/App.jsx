import React, { lazy, Suspense } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Loader from './23.SuspenseComponent/Loader/index'

const App = () => {
    const Home = lazy(()=>import('./23.SuspenseComponent/Home'))
    const Contact = lazy(()=>import('./23.SuspenseComponent/Contact'))
  return (
    <div>
         <BrowserRouter>
         <Routes>
            <Route path='/' element={
                <Suspense fallback={<Loader/>}>
                    <Home/>
                </Suspense>
            }/>
            <Route path='/contact' element={
                <Suspense fallback={<Loader/>}>
                    <Contact/>
                </Suspense>
            }/>
         </Routes>
         </BrowserRouter>
    </div>
  )
}

export default App