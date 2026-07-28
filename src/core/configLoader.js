export class ConfigLoader {
  static getRuntimeConfig() {
    const env = __ENV.RUN_ENV || "qa";
    const scenarioName = __ENV.SCENARIO || "smoke";

    const projectRoot = "C:/Users/Samuel Leite/Desktop/automation/not functional/demoblaze-store";
    const baseUrl = JSON.parse(open(`${projectRoot}/src/resources/config/url-${env}.json`)).BASE_URL;
    const creds = JSON.parse(open(`${projectRoot}/src/resources/data/credencial-${env}.json`)).valid_user;
    const scenariosConfig = JSON.parse(open(`${projectRoot}/src/resources/config/scenarios.json`));

    return {
      env,
      scenarioName,
      baseUrl,
      creds,
      scenariosConfig,
    };
  }
}