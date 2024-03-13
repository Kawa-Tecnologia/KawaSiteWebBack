const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Tag = sequelize.define(
  "Tags",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tag: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [
            [
              "Iniciante",
              "Junior",
              "Pleno",
              "Senior",
              "Especialista",
              "Mestre",
            ],
          ],
          msg: `Status must be one of: "Iniciante",
      "Junior",
      "Pleno",
      "Senior",
      "Especialista",
      "Mestre",`,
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

module.exports = Tag;
