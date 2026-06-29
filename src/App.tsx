import Router from "../src/router/router.tsx";
import { useState } from 'react';
import './App.css';
import { BrowserRouter } from "react-router";

function App() {

  return (
    <>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </>
  )
}

export default App;
