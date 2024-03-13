const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Receipt = sequelize.define(
  "Receipts",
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
    receive_user_id: DataTypes.INTEGER,
    project_id: DataTypes.INTEGER,
    amount: DataTypes.DOUBLE,
    date_receive: DataTypes.DATE,
    date_pay: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    points: DataTypes.INTEGER,
    rate: DataTypes.DOUBLE,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Receipt;
