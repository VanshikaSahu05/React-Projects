import { useState } from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import styled from "styled-components";
import RollDice from "./RollDice";
import { Button } from "../Styled/Button";
import Rules from "./Rules";

const GamePLay = () => {
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [Score, setScore] = useState(0);
  const [error, setError] = useState("");
  const [rule,setRule] = useState(false)

  const generateCurrentNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const rollDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number");
      return;
    }
    const random = generateCurrentNumber(1, 6);
    setCurrentDice((prev) => random);

    if (selectedNumber === random) {
      setScore((prev) => prev + random);
    } else {
      setScore((prev) => prev - random);
    }
    setSelectedNumber();
  };

  return (
    <MainContainer>
      <div className="topSection">
        <TotalScore Score={Score} />
        <NumberSelector
          error={error}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
          setError={setError}
        />
      </div>
      <RollDice currentDice={currentDice} rollDice={rollDice} />
      <div className="buttons">
        <Button  onClick={() =>
            setScore(0)
        }>
            Reset
        </Button>
        <Button  onClick={() =>
            setRule((prev) => !prev)

        }>
            { rule ? "Hide Rule" : "Show Rule"} 
        </Button>
      </div>
      {rule && <Rules  />}
    </MainContainer>
  );
};

export default GamePLay;

const MainContainer = styled.main`
  padding-top: 70px;
  .topSection {
    display: flex;
    align-items: end;
    justify-content: space-around;
  }
  .buttons{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    margin-top: 40px;
  }
`;
