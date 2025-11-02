/* eslint-disable no-console */
import fs from 'fs';
import path from 'path';
import mockData from "./mockData.js";
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const { users, courses, authors } = mockData;
const data = JSON.stringify({ users, courses, authors });
const filepath = path.join(__dirname, "db.json");

fs.writeFile(filepath, data, function(err) {
  err ? console.log(err) : console.log("Mock DB created.");
});
