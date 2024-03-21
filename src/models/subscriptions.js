const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Subscriptions = sequelize.define(
  "Subscriptions",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    status: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [
            [
              "ACTIVE",
              "WAITING",
              "CANCELED BY USER",
              "CANCELED BY SYSTEM",
              "PAUSED"
            ],
          ],
          msg: `Status must be one of: "ACTIVE",
          "WAITING",
          "CANCELED BY USER",
          "CANCELED BY SYSTEM",
          "PAUSED"`,
        },
      },
    },
    user_id: DataTypes.INTEGER,
    order_id: DataTypes.INTEGER,
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["points_adquired", "subscription"]],
          msg: `Status must be one of: "points_adquired", "subscription"`,
        },
      },
    },
    last_payment: DataTypes.DATE,
    next_date_payment: DataTypes.DATE,
    payment_id:  DataTypes.INTEGER,
    external_id: DataTypes.STRING,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Subscriptions;
