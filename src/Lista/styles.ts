import styled from "styled-components";

// Container principal da aplicação
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f4f7fa;
  font-family: Arial, sans-serif;
`;

// Input de busca estilizado
export const Input = styled.input`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  margin-bottom: 15px;
  width: 250px;

  &:focus {
    outline: none;
    border-color: #4caf50;
  }
`;

// Lista de usuários
export const List = styled.ul`
  list-style: none;
  padding: 0;
  width: 250px;
`;

// Cada item da lista
export const ListItem = styled.li`
  background: white;
  padding: 10px;
  margin: 5px 0;
  border-radius: 5px;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

// Botão para incrementar contador
export const Button = styled.button`
  margin-top: 20px;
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
