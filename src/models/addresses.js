const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Address = sequelize.define("Addresses", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  street: DataTypes.STRING,
  number: DataTypes.STRING,
  complement: DataTypes.STRING,
  district: DataTypes.STRING,
  city: DataTypes.STRING,
  state: DataTypes.STRING,
  zip_code: DataTypes.STRING,
  country: DataTypes.STRING,
},
{
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Address;
