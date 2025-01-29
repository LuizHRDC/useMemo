import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f4f7fa;
  font-family: Arial, sans-serif;
`;

export const Title = styled.h1`
  color: #333;
  font-size: 2rem;
  margin-bottom: 10px;
`;

export const SubTitle = styled.h2`
  color: #555;
  font-size: 1.5rem;
  margin-bottom: 20px;
`;

export const Button = styled.button`
  padding: 10px 20px;
  font-size: 1rem;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #45a049;
  }
`;

export const Comment = styled.p`
  font-size: 1rem;
  color: #888;
  margin-top: 10px;
  text-align: center;
  padding: 5px;
  background-color: #e3e3e3;
  border-radius: 5px;
  width: 80%;
  max-width: 600px;
`;
