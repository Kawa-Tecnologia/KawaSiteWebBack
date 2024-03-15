const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");

const Plans = sequelize.define(
  "Plans",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: DataTypes.STRING,
    description: DataTypes.STRING,
    amount: DataTypes.DOUBLE,
    points: DataTypes.STRING,
    previous_amount: DataTypes.DOUBLE,
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["platform", "service"]],
          msg: `Status must be one of: "platform", "service"`,
        },
      },
    },
    qr_code: DataTypes.TEXT,
    period: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["mensal", "anual"]],
          msg: `Status must be one of: "mensal", "anual"`,
        },
      },
    },
    text: DataTypes.STRING,
    active: DataTypes.BOOLEAN,
    preference_id: DataTypes.STRING,
    origin_preference_id: DataTypes.STRING,
    discounted_percentage:  {
      type: DataTypes.DOUBLE, 
      allowNull: false,
    },
    recommendation: {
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

  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Plans;
