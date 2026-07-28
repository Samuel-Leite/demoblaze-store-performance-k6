import { group } from "k6";
import { fixture } from "../src/core/fixtures.js";

const { baseUrl, creds, scenariosConfig, scenarioName } = fixture.ConfigLoader.getRuntimeConfig();

export const options = {
  stages: scenariosConfig.scenarios[scenarioName].stages,
  thresholds: scenariosConfig.scenarios[scenarioName].thresholds,
};

export default function () {
  group("Login do usuário", function () {
    const loginResponse = fixture.HttpClient.login(baseUrl, creds);
    fixture.Asserts.assertWithCheck(loginResponse, fixture.Asserts.login(loginResponse));
  });
}