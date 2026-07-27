import http from "k6/http";
import { check, group } from "k6";
import { b64encode } from "k6/encoding"; 
import { Asserts } from "../src/utils/asserts.js";

const ENV = __ENV.RUN_ENV || "qa";
const SCENARIO = __ENV.SCENARIO || "smoke";

const BASE_URL = JSON.parse(open(`../src/resources/config/url-${ENV}.json`)).BASE_URL;
const creds = JSON.parse(open(`../src/resources/data/credencial-${ENV}.json`)).valid_user;
const scenariosConfig = JSON.parse(open("../src/resources/config/scenarios.json"));

export const options = {
  stages: scenariosConfig.scenarios[SCENARIO].stages,
  thresholds: scenariosConfig.scenarios[SCENARIO].thresholds,
};

export default function () {
  group("Login do usuário", function () {
    const encodedPassword = b64encode(creds.password);

    const loginResponse = http.post(
      `${BASE_URL}/login`,
      JSON.stringify({
        username: creds.username,
        password: encodedPassword,
      }),
      { headers: { "Content-Type": "application/json" } }
    );

    const ok = check(loginResponse, Asserts.login(loginResponse));

    if (!ok) {
      throw new Error(`Falha no login: ${loginResponse.status} - ${loginResponse.body}`);
    }
  });
}