import { check } from "k6";

export class Asserts {
  // Define as validações de negócio associadas ao fluxo de login.
  static login(response) {
    const body = response.body;
    return {
      "status 200": (r) => r.status === 200,
      "auth token presente": () => body.includes("Auth_token"),
      "tempo de resposta < 800ms": (r) => r.timings.duration < 800,
      "sem erro de rede": (r) => r.status !== 0,
    };
  }

  // Executa os checks do k6 e interrompe a execução caso alguma validação falhe.
  static assertWithCheck(response, assertions) {
    const ok = check(response, assertions);

    if (!ok) {
      throw new Error(`Falha na validação: ${response.status} - ${response.body}`);
    }

    return ok;
  }
}
