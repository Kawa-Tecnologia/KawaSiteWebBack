const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const User = require("./users");

const Points = sequelize.define(
  "Points",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    points_acquired: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    amount_paid: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [["REQUESTED", "APPROVED", "CANCELED", "REFUNDED"]],
          msg: `Status must be one of: "REQUESTED",
        "APPROVED",
        "CANCELED",
        "REFUNDED"`,
        },
      },
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [["CREDIT", "DEBIT"]],
          msg: `Status must be one of: "CREDIT", "DEBIT"`,
        },
      },
    },
    process_id: {
      type: DataTypes.INTEGER,
    },
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

Points.belongsTo(User, { foreignKey: "user_id" });
module.exports = Points;
