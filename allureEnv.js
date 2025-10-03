import fs from "fs";
import path from "path";

export function writeAllureEnvironment() {
  // Ensure the allure-results folder exists
  const allureResultsDir = path.resolve(process.cwd(), "allure-results");
  if (!fs.existsSync(allureResultsDir)) {
    fs.mkdirSync(allureResultsDir);
  }

  // Environment info
  const envData = [
    {
      name: "Environment",
      value: process.env.TEST_ENV || "staging",
    },
    {
      name: "Base URL",
      value: process.env.BASE_URL || "https://api.restful-api.dev",
    },
    {
      name: "API Version",
      value: process.env.API_VERSION || "v1",
    },
    {
      name: "reporter",
      value: process.env.REPORTER || "allure",
    },
    {
      name: "Executed By",
      value: process.env.USER || "Raj Kumar",
    },
  ];

  const content = envData
    .map((item) => `${item.name}=${item.value}`)
    .join("\n");

  fs.writeFileSync(
    path.join(allureResultsDir, "environment.properties"),
    content
  );
  console.log("Allure environment metadata created!");
  return content;
}
