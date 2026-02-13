import React from 'react';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';

const LandingPage = () => {

  return <div>
    <h1>Hello from the Landing Page</h1>

  </div>
}


const HelloPage = () => {

  return <div>
    <h1>Hello from the Hello Page</h1>
  </div>
}


const App = () => {


  return <>
  
  <BrowserRouter>
    <Link to="/neet">Go to the Landing Page</Link>
    <Link to="/neet/hello">Go to the Hello Page</Link>

    <Routes>
      <Route path='/neet' element={<Layout />}>
        <Route path='/neet' element={<LandingPage/>} />
        <Route path='/neet/hello' element={<HelloPage/>} />
      </Route>
    </Routes>
  </BrowserRouter>
  
  </>


}


function Layout() {
  return <div>
    
  </div>
}

export default App;
