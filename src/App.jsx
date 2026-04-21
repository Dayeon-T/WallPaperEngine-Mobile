import { Outlet, Link } from "react-router"
import './index.css'
import BottomNavBar from "./components/BottomNavBar"


function App() {

  return (
    <>
      <Outlet />
      <div className="h-16"></div>
      <BottomNavBar />
    </>
  )
}

export default App
