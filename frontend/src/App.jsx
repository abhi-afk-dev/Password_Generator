import { Routes, Route } from "react-router-dom"
import './App.css'
import InterfacePage from "./pages/interface"

function App() {

  return (
    <Routes>
      <Route path="/" element={<InterfacePage />} />
    </Routes>
  )
}

export default App
