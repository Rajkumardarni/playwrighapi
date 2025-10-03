import path from "path";
import fs from "fs";

export class DataReader {
  static getJSONData(fileName) {
    if (!fileName) {
      throw new Error("fileName argument is required");
    }
    const filePath = path.join(process.cwd(), "testdata", fileName);
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  }
}
//const data = DataReader.getJSONData("enviFile.json");
//console.log(data.Password);
//console.log(data.url);
//console.log(data.Username);
