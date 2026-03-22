/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
const config = {
  schemaFile: 'schema-json.json',
  apiFile: './api.ts',
  apiImport: 'emptySliceApi',
  outputFile: './generatedApi.ts',
  hooks: true,
};

module.exports = config;
