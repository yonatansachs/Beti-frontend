/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
const config = {
  schemaFile: './server/schema-json.json',
  apiFile: './api.ts',
  apiImport: 'generatedApi',
  outputFile: './generatedApi.ts',
  hooks: true,
};

module.exports = config;
