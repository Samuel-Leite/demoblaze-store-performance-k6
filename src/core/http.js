import http from "k6/http";
import { b64encode } from "k6/encoding";

export class HttpClient {
  // Executa o fluxo de login enviando as credenciais para o endpoint adequado.
  static login(baseUrl, creds) {
    const encodedPassword = b64encode(creds.password);

    return http.post(
      `${baseUrl}/login`,
      JSON.stringify({
        username: creds.username,
        password: encodedPassword,
      }),
      {
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
