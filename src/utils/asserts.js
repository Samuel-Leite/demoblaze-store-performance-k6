export class Asserts {
  // Validações específicas para login
  static login(response) {
    const body = response.body;
    return {
      "status 200": (r) => r.status === 200,
      "auth token presente": () => body.includes("Auth_token"),
      "tempo de resposta < 800ms": (r) => r.timings.duration < 800,
      "sem erro de rede": (r) => r.status !== 0,
    };
  }
}
