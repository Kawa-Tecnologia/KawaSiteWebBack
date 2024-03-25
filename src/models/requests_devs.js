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
    description: {
      type: DataTypes.TEXT,
      require: true,
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Description cannot be empty",
        },
      },
    },

    name: {
      type: DataTypes.STRING,
      require: true,
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Name cannot be empty",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      require: true,
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Email cannot be empty",
        },
      },
    },
    phone: {
      type: DataTypes.STRING,
      require: true,
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Phone cannot be empty",
        },
      },
    },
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
              "technical_support",
              "operational_support",
              "maintenance",
              "other",
            ],
          ],
          msg: `Status must be one of:  "training",
      "implementation",
      "course",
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
    points_required: {
      type: DataTypes.INTEGER,
      require: true,
      validate: {
        notEmpty: {
          args: true,
          msg: "Points cannot be empty",
        },
      },
    },
    accomplished: DataTypes.BOOLEAN,
    value: DataTypes.DOUBLE,
    cep: DataTypes.STRING,
    local: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["online", "in person"]],
          msg: `Status must be one of:"online","in person"`,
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
