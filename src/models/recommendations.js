const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Recommendations = sequelize.define(
  "Recommendations",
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
    recommendation: DataTypes.STRING,
    discount_percentage: DataTypes.FLOAT
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Recommendations;
