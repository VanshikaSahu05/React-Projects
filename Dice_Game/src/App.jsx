import { useState } from "react"
import StartGame from "./Components/StartGame"
import GamePLay from "./Components/GamePLay"

function App() {
  const [isGameStarted,setIsGameStarted] = useState(false)

  const toggledGamePlay = () => {
    setIsGameStarted((prev) => !prev)
  }


  return (
    <>
    {
      isGameStarted ? <GamePLay /> : <StartGame  toggle={toggledGamePlay} />
    }
    </>
  )
}

export default App
