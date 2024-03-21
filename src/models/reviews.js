const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Review = sequelize.define(
  "Reviews",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: DataTypes.STRING,
    avaliation: DataTypes.FLOAT,
    service: DataTypes.INTEGER,
    technical_knowledge: DataTypes.INTEGER,
    practicality: DataTypes.INTEGER,
    availability: DataTypes.INTEGER,
    term: DataTypes.INTEGER,
    resolution: DataTypes.INTEGER,
    content: DataTypes.TEXT,
    user_id: DataTypes.INTEGER,
    receive_user_id: DataTypes.INTEGER,
    project_id: DataTypes.INTEGER,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Review;
