import { useState, useMemo } from "react";
import { Container, Title, SubTitle, Button, Comment } from "./styles";

export const FatorialDois = () => {
  const [numero, setNumero] = useState(1); // Estado para armazenar o número
  const [contador, setContador] = useState(0); // Estado independente

  // Cálculo do fatorial com useMemo
  const fatorial = useMemo(() => {
    console.log("Calculando o fatorial...");

    const calcularFatorial = (n: number): number => {
      if (n <= 1) return 1;
      return n * calcularFatorial(n - 1);
    };

    return calcularFatorial(numero);
  }, [numero]); // Recalcula apenas quando `numero` mudar

  return (
    <Container>
      <Title>Número: {numero}</Title>
      <SubTitle>Fatorial: {fatorial}</SubTitle>

      <Button onClick={() => setNumero(numero + 1)}>Incrementar Número</Button>

      <SubTitle>Contador: {contador}</SubTitle>
      <Button onClick={() => setContador(contador + 1)}>
        Incrementar Contador
      </Button>

      <Comment>
        O fatorial é calculado apenas quando o número muda. O contador pode ser
        incrementado sem afetar o cálculo do fatorial.
      </Comment>
    </Container>
  );
};
