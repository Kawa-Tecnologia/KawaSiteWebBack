const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Payments = sequelize.define(
  "Payments",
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
              "REQUESTED",
              "APPROVED",
              "CANCELED",
              "REFUNDED",
              "PAID",
              "RECEIVED",
              "CONVERTED",
            ],
          ],
          msg: `Status must be one of: "REQUESTED",
        "APPROVED",
        "CANCELED",
        "REFUNDED",
        "PAID",
        "RECEIVED",
        "CONVERTED"`,
        },
      },
    },
    user_id: DataTypes.INTEGER,
    order_id: DataTypes.INTEGER,
    amount: DataTypes.FLOAT,
    date: DataTypes.DATE,
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["points_adquired", "subscription"]],
          msg: `Status must be one of: "points_adquired", "subscription"`,
        },
      },
    },
    confirmation_date: DataTypes.DATE,
    next_date_payment: DataTypes.DATE,
    method: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["CREDIT_CARD", "BANK_SLIP", "PIX"]],
          msg: `Status must be one of: "CREDIT_CARD", "BANK_SLIP", "PIX"`,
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

module.exports = Payments;
