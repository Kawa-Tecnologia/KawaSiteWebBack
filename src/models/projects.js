const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Project = sequelize.define("Projects", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  link: DataTypes.STRING,
  image: DataTypes.STRING,
  duration: DataTypes.INTEGER,
  user_id: DataTypes.INTEGER,
  date: DataTypes.DATE,
  active: DataTypes.BOOLEAN,
  points_required: DataTypes.INTEGER,
  accomplished: DataTypes.BOOLEAN,
},
{
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Project;
