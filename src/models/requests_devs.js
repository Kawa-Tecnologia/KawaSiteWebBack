const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const RequestDev = sequelize.define(
  "RequestDevs",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    ip_adress: DataTypes.STRING,
    type: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [
            [
              "training",
              "implementation",
              "course",
              "classroom",
              "technical_support",
              "operational_support",
              "maintenance",
              "other",
            ],
          ],
          msg: `Status must be one of:  "training",
      "implementation",
      "course",
      "classroom",
      "technical_support",
      "operational_support",
      "maintenance",
      "other"`,
        },
      },
    },
    term: DataTypes.INTEGER,
    date: DataTypes.DATE || null,
    active: DataTypes.BOOLEAN,
    points_required: DataTypes.INTEGER,
    accomplished: DataTypes.BOOLEAN,
    value: DataTypes.DOUBLE,
    cep: DataTypes.STRING,
    local:{
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [
            [
             "online","in person"
            ],
          ],
          msg: `Status must be one of:"online","in person"`
        },
      },
    },
    user_id_requested: DataTypes.INTEGER,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = RequestDev;
