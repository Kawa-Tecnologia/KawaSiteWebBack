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
    jsonData:{
      type: DataTypes.JSONB, 
      allowNull: false,
    },
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);


module.exports = Webhooks;
