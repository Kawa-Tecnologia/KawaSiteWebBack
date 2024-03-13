const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const RequestDev = require("./requests_devs");
const Users = require("./users");
const RequestDevRecords = sequelize.define(
  "RequestDevsServiceRecords",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    request_dev_id: DataTypes.INTEGER,
    user_id: DataTypes.INTEGER,
    receive_user_id: DataTypes.INTEGER,
    accomplished: DataTypes.BOOLEAN,
    term: DataTypes.INTEGER,
    date: DataTypes.DATE,
    active: DataTypes.BOOLEAN,
    value: DataTypes.DOUBLE,
    avaliation: DataTypes.INTEGER,
    request_comment: DataTypes.TEXT,
    status: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["REQUESTED", "APPROVED", "CANCELED", "PAID"]],
          msg: `Status must be one of: "REQUESTED", "APPROVED", "CANCELED", "PAID"`,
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
RequestDevRecords.belongsTo(RequestDev, { foreignKey: "request_dev_id" });
RequestDevRecords.hasOne(Users, { foreignKey: "user_id" });

module.exports = RequestDevRecords;
