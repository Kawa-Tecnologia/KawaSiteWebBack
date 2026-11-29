const ProfessionalInfos = require("../models/professional");
const User = require("../models/users");
const { Op } = require("sequelize");
const Tag = require("../models/tags");
const Review = require("../models/reviews");

const usersService = async (params) => {
  const page = params.page || 1;
  const type = params.type || "recruiter";
  const limit = 6;
  const plansIdsService = [5, 6, 7, 8];
  const plansIdsPlatform = [1, 2, 3, 4];

  const offset = (page - 1) * limit || 0;
  let query =
    type === "service"
      ? {
          attributes: ["id", "fullname", "avaliation", "bonus", "email", "phone"],
          where: {
            active: true,
            plan_id: {
              [Op.in]: plansIdsService,
            },
          },
          include: [
            {
              model: ProfessionalInfos,
              required: true,
              attributes: [
                "job_title",
                "skills",
                "tag_id",
                "cv_link",
                "presentation",
                "profile_linkedin",
                "profile_github",
                "tools",
                "url",
                "imageSrc",
                "experience_years",
              ],
            },
          ],
          limit,
          offset,
          order: [
            ["avaliation", "DESC"],
            ["bonus", "DESC"],
          ],
        }
      : type === "platform"
      ? {
          attributes: ["fullname", "avaliation", "bonus", "email", "phone"],
          where: {
            active: true,
          },
          include: {
            model: ProfessionalInfos,
            include: [
              {
                model: Tag,
                required: true,
              },
            ],
            required: true,
            attributes: [
              "job_title",
              "skills",
              "tag_id",
              "cv_link",
              "presentation",
              "profile_linkedin",
              "profile_github",
              "tools",
              "url",
              "imageSrc",
              "experience_years",
            ],
          },
          limit,
          offset,
          order: [
            ["avaliation", "DESC"],
            ["bonus", "DESC"],
          ],
        }
      : {
          attributes: ["fullname", "avaliation", "bonus", "email", "phone"],
          where: {
            active: true,
            plan_id: {
              [Op.in]: plansIdsPlatform,
            },
          },
          include: {
            model: ProfessionalInfos,
            required: true,
            attributes: [
              "job_title",
              "skills",
              "tag_id",
              "cv_link",
              "presentation",
              "profile_linkedin",
              "profile_github",
              "tools",
              "url",
              "imageSrc",
              "experience_years",
            ],
          },
          limit,
          offset,
          order: [
            ["avaliation", "DESC"],
            ["bonus", "DESC"],
          ],
        };
  if (type === "recruiter") {
    const nivelId = parseInt(params.tag);
    const tools = params.tools?.push(params.programmingLanguage);
    query = {
      attributes: ["fullname", "avaliation", "bonus", "email", "phone"],
      where: {
        active: true,
      },
      include: {
        model: ProfessionalInfos,
        required: true,
        where: {
          tag_id: nivelId,
          skills: {
            [Op.or]: params.skills?.map((skill) => ({
              [Op.like]: `%${skill}%`,
            })),
          },
          ...(tools?.length && {
            tools: {
              [Op.or]: tools?.map((tool) => ({ [Op.like]: `%${tool}%` })),
            },
          }),
          presentation: {
            [Op.or]: params.presentation?.includes(keyword),
          },
          attributes: [
            "job_title",
            "skills",
            "tag_id",
            "cv_link",
            "presentation",
            "profile_linkedin",
            "profile_github",
            "tools",
            "url",
            "imageSrc",
            "experience_years",
          ],
        },
        limit,
        offset,
        order: [
          ["avaliation", "DESC"],
          ["bonus", "DESC"],
        ],
      },
    };
  }

  const users = await User.findAll(query);

  if (type === "service") {
    const usersIds = users.map((user) => user.id);

    const reviews = await Review.findAll({
      attributes: ["avaliation", "content", "created_at", "user_id"],
      where: {
        user_id: {
          [Op.in]: usersIds,
        },
      },
      order: [["created_at", "DESC"]],
    });

    users.forEach((user) => {
      const userId = user.id;
      const matchingAvaliation = reviews.find(
        (avaliation) => avaliation.dataValues.user_id === userId
      );
      if (matchingAvaliation) {
        user.dataValues.Avaliation = matchingAvaliation.dataValues;
      } else {
        user.dataValues.Avaliation = null;
      }
    });
  }
  return users;
};

module.exports = {
  usersService,
};
