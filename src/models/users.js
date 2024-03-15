const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");

const ProfessionalInfos = require("./professional");
const Address = require("./addresses");
const Review = require("./reviews");

const Users = sequelize.define(
  "Users",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    fullname: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      require: true,
      unique: true,
    },
    phone: DataTypes.STRING,
    addresses_id: DataTypes.INTEGER,
    document_number: {
      type: DataTypes.STRING,
      require: true,
    },

    points: DataTypes.INTEGER,
    active: DataTypes.BOOLEAN,
    password: {
      type: DataTypes.STRING,
      require: true,
    },
    avaliation: DataTypes.INTEGER,
    bonus: DataTypes.INTEGER,
    plan_id: DataTypes.INTEGER,
    ip_adress: DataTypes.STRING,
    last_login_attempt: DataTypes.DATE,
    login_success: DataTypes.BOOLEAN,
    login_attempts_failures: DataTypes.INTEGER,
    recommendation: DataTypes.STRING
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);
Users.hasOne(ProfessionalInfos, { foreignKey: "user_id" });
Users.belongsTo(Address, { foreignKey: "addresses_id" });
module.exports = Users;
