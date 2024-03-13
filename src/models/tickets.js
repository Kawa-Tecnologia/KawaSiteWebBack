const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Tickets = sequelize.define(
  "Tickets",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    project_id: DataTypes.INTEGER || null,
    user_id: DataTypes.INTEGER,
    receive_user_id: DataTypes.INTEGER,
    date: DataTypes.DATE,
    status: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["REQUESTED", "APPROVED", "CANCELED", "REFUNDED", "PAID"]],
          msg: `Status must be one of: "REQUESTED", "APPROVED", "CANCELED", "REFUNDED", "PAID"`,
        },
      },
    },
    receipt_id: DataTypes.INTEGER,
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["points_adquired", "subscription"]],
          msg: `Status must be one of: "points_adquired", "subscription"`,
        },
      },
    },
    points: DataTypes.INTEGER,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Tickets;
