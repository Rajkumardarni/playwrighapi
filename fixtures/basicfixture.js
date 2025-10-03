import { test as base, expect } from "@playwright/test";
import { DataReader } from "../utils/dataReader.js";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";
import { logFile, logger } from "../utils/logger.js";
import { APIHelper } from "../utils/APIHelper.js";
import * as allure from "allure-js-commons";
import dotenev from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const loginData = DataReader.getJSONData("enviFile.json");
dotenev.config();
const baseUrl = process.env.API_BASE_URL;

const test = base.extend({
  apiHelper: async ({}, use) => {
    const helper = new APIHelper(baseUrl);
    await use(helper);
  },

  userId: async ({ apiHelper }, use) => {
    allure.feature("User API");
    allure.story("POST User");
    allure.severity("critical");
    allure.description("This test validates the POST /objects.");
    const helper = new APIHelper(baseUrl);

    //const response = await helper.post("/objects", { name: "Fixture User" });
    //logger.info(`POST Response Body: ${JSON.stringify(response, null, 2)}`);
    // 🔍 Validate response here before exposing id
    //await use(response.id); // provide id to all tests
  },

  afterEach: async ({}, testInfo) => {
    logger.info("--- Attaching logs to Allure ---");

    if (fs.existsSync(logFile)) {
      const content = fs.readFileSync(logFile, "utf-8");
      allure.addAttachment("Execution Logs", content, "text/plain");
    }

    logger.info("--- Finished attaching logs ---");
  },
});

// Attach logs after each test automatically

export { test, expect };
