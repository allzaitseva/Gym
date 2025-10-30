//import { useState } from 'react'
import { Routes, Route, Outlet } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LogInPage from "./pages/LogInPage";

function Layout() {
  return <Outlet />;
}

function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/login' element={<LogInPage />} />
      </Route>
    </Routes>
  )
}

export default App
