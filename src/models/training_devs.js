const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const TrainingDevs = sequelize.define(
  "TrainingDevs",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: DataTypes.STRING,
    url_video: DataTypes.STRING,
    url_thumbnail: DataTypes.STRING,
    avaliation: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    user_id: DataTypes.INTEGER,
    description: DataTypes.TEXT,
    active: DataTypes.BOOLEAN,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = TrainingDevs;
