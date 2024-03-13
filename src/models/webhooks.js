const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");

const ProfessionalInfos = require("./professional");
const Address = require("./addresses");

const Webhooks = sequelize.define(
  "Webhooks",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    gateway: DataTypes.STRING,
    status: DataTypes.STRING,
    payment_method_id: DataTypes.INTEGER,
    description: DataTypes.STRING,
    external_reference: DataTypes.STRING,
    transaction_amount: DataTypes.DOUBLE,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);


module.exports = Webhooks;
