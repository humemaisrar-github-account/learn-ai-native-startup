import { loadTests } from "./generate-tests.mjs";

export default async function () {
  return loadTests(true);
}
