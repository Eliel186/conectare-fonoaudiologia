// Campanha de janeiro de 2027. Sai do ar sozinha em 01/02/2027 e o site volta aos textos normais.
// Para desligar antes, troque LIGADA para false.
const LIGADA = true;
const VIRADA = new Date('2027-01-01T00:00:00-03:00');
const FIM = new Date('2027-02-01T00:00:00-03:00');

export function campanhaJaneiro(agora = new Date()) {
  if (!LIGADA || agora >= FIM) return null;
  return { anoJaComecou: agora >= VIRADA };
}
