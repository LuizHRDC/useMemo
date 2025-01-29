import styled from 'styled-components';

// Contêiner principal
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f0f4f8;
  font-family: 'Arial', sans-serif;
  color: #333;
`;

// Título principal
export const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #0077b6;
`;

// Subtítulo
export const Subtitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: #03045e;
`;

// Botões
export const Button = styled.button`
  padding: 0.75rem 1.5rem;
  margin: 0.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  color: #fff;
  background-color: #0077b6;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #023e8a;
  }

  &:active {
    background-color: #03045e;
  }
`;
