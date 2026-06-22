const path = require("path");
const YAML = require("yamljs");

const openApiSpecPath = path.resolve(__dirname, "../../../docs/3-api-spec.yaml");
const openApiSpec = YAML.load(openApiSpecPath);

module.exports = {
  openApiSpec,
};
