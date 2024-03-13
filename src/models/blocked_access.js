const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const BlockedAccess = sequelize.define(
  "BlockedAccess",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    ip: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    reason: DataTypes.STRING,
    blocked_at: DataTypes.DATE,
    document_number: DataTypes.STRING,
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["login", "receipt", "points"]],
          msg: `Status must be one of: "login", "receipt", "points"`,
        },
      },
    },
    analysis: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["suspect", "released", "blocked"]],
          msg: `Status must be one of: "suspect", "released", "blocked"`,
        },
      },
    },
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = BlockedAccess;
