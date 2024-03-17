const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Users = require("./users");
const Order = sequelize.define(
  "Orders",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: DataTypes.INTEGER,
    date: DataTypes.DATE,
    status: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["REQUESTED", "APPROVED", "CANCELED", "REFUNDED", "PAID"]],
          msg: `Status must be one of: "REQUESTED",
            "APPROVED",
            "CANCELED",
            "REFUNDED",
            "PAID"`,
        },
      },
    },
    payment_id: DataTypes.INTEGER,
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["points_adquired", "subscription"]],
          msg: `Status must be one of: "points_adquired", "subscription"`,
        },
      },
    },
    points_required: DataTypes.INTEGER,
    amount: DataTypes.DOUBLE,
    nfeId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    nfeStatus: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    nfeLink: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);
Order.belongsTo(Users, { foreignKey: "user_id" });

module.exports = Order;
