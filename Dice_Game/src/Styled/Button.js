import styled from "styled-components"
export const Button = styled.button`
min-width: 220px;
color: white;
background-color: black;
padding: 10px 18px;
border-radius: 5px;
border: none;
font-size: 16px;
border: 1px black transparent;
transition:0.4s background ease-in;
cursor: pointer;
&:hover{
    background-color: white;
    color: black;
    border: 1px black solid;
    transition:0.3s background ease-in;
}
`