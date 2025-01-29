import { useState, useMemo } from "react";
import { Container, Title, SubTitle, Button, Comment } from "./styles";

export const Fatorial = () => {
  const [numero, setNumero] = useState(1); // Estado para armazenar o número

  // Cálculo do fatorial com useMemo
  const fatorial = useMemo(() => {
    console.log("Calculando o fatorial...");

    const calcularFatorial = (n: number): number => {
      if (n <= 1) return 1;
      return n * calcularFatorial(n - 1);
    };

    // Armazena o resultado do cálculo do fatorial
    const resultadoFatorial = calcularFatorial(numero);
    console.log("Fatorial calculado:", resultadoFatorial);

    return resultadoFatorial;
  }, [numero]); // Só recalcula se `numero` mudar

  return (
    <Container>
      <Title>Número: {numero}</Title>
      <SubTitle>Fatorial: {fatorial}</SubTitle>{" "}
      <Comment>
        O valor do fatorial é armazenado e recalculado somente quando o número
        muda.
      </Comment>
      <Button onClick={() => setNumero(numero + 1)}>Incrementar Número</Button>
    </Container>
  );
};
