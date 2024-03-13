const { DataTypes } = require("sequelize");
//const sequelize = require("../databases/mysql/index");
const sequelize = require("../databases/postgres/index");
const Tag = require("./tags");

const ProfessionalInfos = sequelize.define(
  "ProfessionalInfos",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    fantasy_name: DataTypes.STRING,
    user_id: DataTypes.INTEGER,
    name: DataTypes.STRING,
    job_title: DataTypes.STRING,
    company: DataTypes.STRING,
    document_number: DataTypes.STRING,
    experience_years: DataTypes.INTEGER,
    skills: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
      defaultValue: [],
    },
    tools: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
      defaultValue: [],
    },
    cv_link: DataTypes.STRING,
    profile_linkedin: DataTypes.STRING,
    profile_github: DataTypes.STRING,
    url: DataTypes.STRING,
    presentation: DataTypes.TEXT,
    tag_id: DataTypes.INTEGER,
    imageSrc: DataTypes.STRING,
  },
  {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);
ProfessionalInfos.belongsTo(Tag, { foreignKey: "tag_id" });

module.exports = ProfessionalInfos;
