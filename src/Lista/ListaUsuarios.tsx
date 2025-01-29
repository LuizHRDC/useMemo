import { useState, useMemo } from "react";
import { Container, Input, List, ListItem, Button } from "./styles";

const usuarios = [
  { id: 1, nome: "Ana" },
  { id: 2, nome: "Bruno" },
  { id: 3, nome: "Carlos" },
  { id: 4, nome: "Daniela" },
];

export const ListaUsuarios = () => {
  const [busca, setBusca] = useState("");
  const [contador, setContador] = useState(0); // Estado independente

  // Filtragem com useMemo
  const usuariosFiltrados = useMemo(() => {
    console.log("Filtrando usuários...");
    return usuarios.filter((usuario) =>
      usuario.nome.toLowerCase().includes(busca.toLowerCase())
    );
  }, [busca]); // Apenas recalcula quando `busca` muda

  return (
    <Container>
      <Input
        type="text"
        placeholder="Buscar usuário"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      <List>
        {usuariosFiltrados.map((usuario) => (
          <ListItem key={usuario.id}>{usuario.nome}</ListItem>
        ))}
      </List>
      <Button onClick={() => setContador(contador + 1)}>
        Contador: {contador}
      </Button>
    </Container>
  );
};

export default ListaUsuarios;
