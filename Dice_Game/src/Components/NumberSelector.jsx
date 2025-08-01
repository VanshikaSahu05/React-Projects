import React, { useState } from "react";
import styled from "styled-components";
const NumberSelector = ({setError,selectedNumber,setSelectedNumber,error}) => {
  const array = [1, 2, 3, 4, 5, 6];


  const errorHandler = (value) => {
    setSelectedNumber(value)
    setError("")
  }

  return (
      <NumberSelectorContainer>
        <p className="error">{error}</p>
        <div className="flex">
        {array.map((value, i) => (
          <Box
            isSelected={value === selectedNumber}
            key={i}
            onClick={() => errorHandler(value) }
          >
            {value}
          </Box>
        ))}
      </div>
      <p className="selectNum">
        Select Number
      </p>
      </NumberSelectorContainer>
  );
};

export default NumberSelector;

const Box = styled.div`
  width: 72px;
  height: 72px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  background-color: ${(props) => (props.isSelected ? "black" : "white")};
  color: ${(props) => (props.isSelected ? "white" : "black")};
`;
const NumberSelectorContainer = styled.div`
display: flex;
flex-direction: column;
align-items: end;
  .flex{
    display: flex;
    gap: 24px;
  }
  .selectNum{
    font-size: 24px;
    font-weight:bold;
  }
  .error{
    color: red;
  }
`;
