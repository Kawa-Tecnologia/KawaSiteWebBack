const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Logs = sequelize.define(
  "Logs",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    jsonData: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["SUCCESS", "ERROR", "WARNING", "INFORMATION"]],
          msg: `Status must be one of: "SUCCESS", "ERROR", "WARNING", "INFORMATION"`,
        },
      },
    },
    function: DataTypes.STRING
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Logs;
