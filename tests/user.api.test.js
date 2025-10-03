import { test, expect } from "../fixtures/basicfixture.js";
import { logger } from "../utils/logger.js";
import * as allure from "allure-js-commons";
import { writeAllureEnvironment } from "../allureEnv.js";

test.beforeAll(async () => {
  const envContent = writeAllureEnvironment();

  // Attach environment info in Allure for the test run
  allure.attachment("Environment Info", envContent, "text/plain");
});

test.describe.serial("User API", () => {
  let createdId;
  let updatedId;
  //test
  test("POST - Create object", async ({ apiHelper }) => {
    allure.feature("User API");
    allure.story("Create User");
    allure.severity("critical");
    allure.description("This test validates the POST /objects endpoint.");

    const payload = {
      name: "Playwright Laptop",
      data: { year: 2025, price: 1200 },
    };

    const response = await apiHelper.post("/objects", payload);

    // Attach response to Allure
    allure.attachment(
      "POST Response",
      JSON.stringify(response, null, 2),
      "application/json"
    );

    console.log("POST Response:", response);

    createdId = response.id;
    expect(createdId).toBeDefined();
    expect(response.name).toBe("Playwright Laptop");
  });

  test("should update user with PUT", async ({ apiHelper }) => {
    allure.feature("User API");
    allure.story("Update User");
    allure.severity("critical");
    allure.description("This test validates the PUT /objects/:id endpoint.");
    logger.info("-------PUT Request execution started-------");

    const data = {
      name: "updated pro",
      data: {
        year: 2019,
        price: 2049.99,
        "CPU model": "Intel Core i9",
        "Hard disk size": "1 TB",
        color: "silver",
      },
    };

    const response = await apiHelper.put(`/objects/${createdId}`, data);

    allure.attachment(
      "PUT Response",
      JSON.stringify(response, null, 2),
      "application/json"
    );

    updatedId = response.id ?? createdId;

    logger.info(`fetch id from PUT response:${createdId}`);
    logger.info("starting validate id property");
    logger.info("ending validate id property");

    logger.info("starting validate name property");
    expect(response).toHaveProperty("name", "updated pro");
    logger.info("ending validate name property");

    logger.info("starting validate update property");
    expect(response).toHaveProperty("updatedAt");
    logger.info("ending validate update property");

    expect(new Date(response.updatedAt).toString()).not.toBe("Invalid Date");

    logger.info("starting validate data object");

    expect(response).toHaveProperty("data");
    expect(response.data.year).toBe(2019);
    expect(response.data.price).toBe(2049.99);
    expect(response.data["CPU model"]).toBe("Intel Core i9");
    expect(response.data["Hard disk size"]).toBe("1 TB");
    expect(response.data.color).toBe("silver");
    logger.info("ending validate data object");

    logger.info("-------PUT Request execution ended-------");
  });

  test("should GET request", async ({ apiHelper }) => {
    allure.feature("User API");
    allure.story("Get User");
    allure.severity("normal");
    allure.description("This test validates the GET /objects/:id endpoint.");

    logger.info("-------GET Request execution started-------");
    logger.info(`get USER ID from PUT fixture: ${updatedId}`);

    const response = await apiHelper.get(`/objects/${updatedId}`);

    allure.attachment(
      "GET Response",
      JSON.stringify(response, null, 2),
      "application/json"
    );

    logger.info("starting validate id property");
    expect(response).toHaveProperty("id", updatedId);
    logger.info("ending validate id property");

    logger.info("starting validate name property");
    expect(response).toHaveProperty("name", "updated pro");
    logger.info("ending validate name property");

    logger.info("starting validate data object");
    expect(response.data.year).toBe(2019);
    expect(response.data.price).toBe(2049.99);
    expect(response.data["CPU model"]).toBe("Intel Core i9");
    expect(response.data["Hard disk size"]).toBe("1 TB");
    expect(response.data.color).toBe("silver");
    logger.info("ending validate data object");

    logger.info("-------GET Request execution ended-------");
  });

  test("should DELETE request", async ({ apiHelper }) => {
    allure.feature("User API");
    allure.story("Delete User");
    allure.severity("blocker");
    allure.description("This test validates the DELETE /objects/:id endpoint.");

    logger.info("-------DELETE Request execution started-------");
    logger.info(`USER ID: ${updatedId}`);

    const response = await apiHelper.delete(`/objects/${updatedId}`, Headers);

    allure.attachment(
      "DELETE Response",
      JSON.stringify(response, null, 2),
      "application/json"
    );
    logger.info("starting validate message property exists");
    expect(response).toHaveProperty("message");
    logger.info("ending validate message property exists");

    logger.info("starting validate message property ");
    expect(response.message).toContain(`${updatedId}`);
    expect(response.message).toBe(
      `Object with id = ${updatedId} has been deleted.`
    );
    logger.info("ending validate message property");

    logger.info("-------DELETE Request execution started-------");
  });
});
