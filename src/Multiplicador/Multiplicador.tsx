import { useState, useMemo } from "react";
import { Container, Title, Subtitle, Button } from "./styles";

const MeuComponente = () => {
  const [contador, setContador] = useState(0);
  const [multiplicador, setMultiplicador] = useState(1);

  // Cálculo pesado depende do multiplicador
  const valorCalculado = useMemo(() => {
    console.log("Recalculando com o multiplicador...");
    return contador * multiplicador;
  }, [contador, multiplicador]); // Recalcula apenas quando o multiplicador mudar

  return (
    <Container>
      <Title>Contador: {contador}</Title>
      <Subtitle>Resultado: {valorCalculado}</Subtitle>
      <Button onClick={() => setContador(contador + 1)}>Incrementar</Button>
      <Button onClick={() => setMultiplicador(multiplicador + 1)}>
        Alterar Multiplicador
      </Button>
    </Container>
  );
};

export default MeuComponente;
