import { expect } from "../fixtures/basicfixture.js";
import { ok } from "assert";
//import dotenev from "dotenv";
import { logger } from "./logger";

//dotenev.config();
export class APIHelper {
  constructor(baseURL) {
    if (!baseURL) throw new Error("API baseURL is required");
    this.baseURL = baseURL;
    this.defaultHeaders = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
  }

  // async setAuthToken(token) {
  //  this.defaultHeaders["Authrization"] = "bearer" + token;
  //}

  async setAPIKey(token) {
    this.defaultHeaders["x-api-key"] = token;
  }

  async clearAuthtoken() {
    delete this.defaultHeaders["Authorization"];
  }

  //POST request
  async post(endPoint, data = {}, headers = {}) {
    const requestOptions = {
      method: "POST",
      headers: { ...this.defaultHeaders, ...headers },
      body: JSON.stringify(data),
    };

    // Debug
    logger.info("POST API REQUEST");

    logger.info(`URL: ${this.baseURL}${endPoint}`);

    logger.info(`Method: ${requestOptions.method}`);

    logger.info(`Headers: ${JSON.stringify(requestOptions.headers, null, 2)}`);

    logger.info(`Body: ${requestOptions.body}`);

    const response = await fetch(this.baseURL + endPoint, requestOptions);

    //  Debug response
    const json = await response.json();
    console.log(json);

    if (!response.ok) {
      throw new Error(
        `POST ${endPoint} failed: ${response.status} ${response.statusText}`
      );
    }

    // expect(json).toHaveProperty("id");
    // expect(response.id).not.toBeNull();
    //expect(json).toHaveProperty("name", "Fixture User");

    logger.info(`Status: ${response.status} ${response.statusText}`);
    logger.info(
      `Response Headers: ${JSON.stringify([...response.headers], null, 2)}`
    );

    return json;
  }

  //put request
  async put(endPoint, data = {}, headers = {}) {
    const resposeOptions = {
      method: "PUT",
      headers: {
        ...this.defaultHeaders,
        ...headers,
      },
      body: JSON.stringify(data),
    };
    logger.info("PUT API REQUEST");

    logger.info(`URL: ${this.baseURL}${endPoint}`);

    logger.info(`Method: ${resposeOptions.method}`);

    logger.info(`Headers: ${JSON.stringify(resposeOptions.headers, null, 2)}`);

    logger.info(`Body: ${resposeOptions.body}`);

    const response = await fetch(this.baseURL + endPoint, resposeOptions);

    if (!response.status == 200 || response.status == 201) {
      throw new Error(
        `PUT ${endPoint} failed: ${response.status} ${response.statusText}`
      );
    }
    const json = await response.json();

    console.log(json);

    logger.info(`Status: ${response.status} ${response.statusText}`);
    logger.info(
      `Response Headers: ${JSON.stringify([...response.headers], null, 2)}`
    );

    return json;
  }

  //get request
  async get(endpoint, headers = {}) {
    const requestOptions = {
      method: "GET",
      headers: {
        ...this.defaultHeaders,
        ...headers,
      },
    };

    logger.info("GET API REQUEST");

    logger.info(`URL: ${this.baseURL}${endpoint}`);

    logger.info(`Method: ${requestOptions.method}`);

    logger.info(`Headers: ${JSON.stringify(requestOptions.headers, null, 2)}`);

    logger.info(`Body: ${requestOptions.body}`);

    const response = await fetch(this.baseURL + endpoint, requestOptions);

    const json = await response.json();
    console.log(json);
    logger.info(`Status: ${response.status} ${response.statusText}`);
    logger.info(
      `Response Headers: ${JSON.stringify([...response.headers], null, 2)}`
    );

    return json;
  }

  //delete request

  async delete(endpoint, headers = {}) {
    const requestOptions = {
      method: "DELETE",
      headers: {
        ...this.defaultHeaders,
        ...headers,
      },
    };

    logger.info("DELETE API REQUEST");

    logger.info(`URL: ${this.baseURL}${endpoint}`);

    logger.info(`Method: ${requestOptions.method}`);

    logger.info(`Headers: ${JSON.stringify(requestOptions.headers, null, 2)}`);

    logger.info(`Body: ${requestOptions.body}`);

    const response = await fetch(this.baseURL + endpoint, requestOptions);
    const json = await response.json();

    console.log(json);

    logger.info(`Status: ${response.status} ${response.statusText}`);
    logger.info(
      `Response Headers: ${JSON.stringify([...response.headers], null, 2)}`
    );

    return json;
  }
}

//const n = new APIHelper();
//console.log(n.baseURL);
//console.log(n.defaultHeaders);
