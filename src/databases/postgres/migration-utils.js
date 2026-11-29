async function tableNames(queryInterface) {
  const tables = await queryInterface.showAllTables();
  return tables.map((table) =>
    typeof table === "string" ? table : table.tableName || table.table_name
  );
}

async function createTableIfNotExists(queryInterface, tableName, attributes) {
  const names = await tableNames(queryInterface);
  if (!names.includes(tableName)) {
    await queryInterface.createTable(tableName, attributes);
  }
}

async function dropTableIfExists(queryInterface, tableName) {
  const names = await tableNames(queryInterface);
  if (names.includes(tableName)) {
    await queryInterface.dropTable(tableName);
  }
}

module.exports = {
  createTableIfNotExists,
  dropTableIfExists,
};
