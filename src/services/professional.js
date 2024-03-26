const ProfessionalInfo = require("../models/professional");
const Users = require("../models/users");
const { Op } = require("sequelize");

const querySearch = (body, filteredSkills, presentation, filteredTools) => {
  let query;

  if (body.level === '3') {
    query = {
      where: {
        [Op.or]: [
          {
            tag_id: parseInt(body.tag_id),
          },
          {
            ...(filteredSkills?.length && {
              skills: {
                [Op.contains]: filteredSkills,
              },
            }),
          },
          {
            ...(filteredTools?.length && {
              tools: {
                [Op.contains]: filteredTools,
              },
            }),
          },
          {
            ...(presentation && {
              presentation: {
                [Op.like]: presentation,
              },
            }),
          },
        ],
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
        "user_id",
      ],
      nest: true,
      limit: 8,
      offset: 0,

      raw: true,
    };
  } else if (body.level === '2') {
    query = {
      where: {
        tag_id: parseInt(body.tag_id),
        ...(filteredSkills?.length && {
          skills: {
            [Op.contains]: filteredSkills,
          },
        }),
        ...(filteredTools?.length && {
          tools: {
            [Op.contains]: filteredTools,
          },
        }),
        ...(presentation && {
          presentation: {
            [Op.like]: presentation,
          },
        }),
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
        "user_id",
      ],
      nest: true,
      limit: 8,
      offset: 0,

      raw: true,
    };
  } else if (body.level === '1') {
    query = {
      where: {
        tag_id: parseInt(body.tag_id),
        ...(filteredSkills?.length && {
          skills: {
            [Op.contains]: filteredSkills,
          },
        }),
        ...(filteredTools?.length && {
          tools: {
            [Op.contains]: filteredTools,
          },
        }),
        ...(presentation && {
          presentation: {
            [Op.like]: presentation,
          },
        }),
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
        "user_id",
      ],
      nest: true,
      limit: 8,
      offset: 0,

      raw: true,
    };
  }
  return query;
};
const professionalIdService = async (id) => {
  return await ProfessionalInfo.findOne({
    where: {
      id: id,
    },
  });
};

const professionalUserService = async (id) => {
  const userId = parseInt(id);
  return await ProfessionalInfo.findOne({
    where: {
      user_id: userId,
    },
  });
};

const professionalCreateService = async (body) => {
  await ProfessionalInfo.create(body);
  return "ok";
};

const professionalUpdateService = async (id, body) => {
  return await ProfessionalInfo.update(body, {
    where: {
      id: id,
    },
  });
};

const professionalUserUpdateService = async (userId, body) => {
  if (body.tag_id) {
    body.tag_id = parseInt(body.Tag.id);
  }
  return await ProfessionalInfo.update(body, {
    where: {
      user_id: userId,
    },
  });
};

const professionalSearchService = async (body) => {
  body.tools?.push(body.programmingLanguage);
  const filteredSkills = body.skills?.filter((skill) => skill.trim() !== "");
  const presentation = body.keywords;
  const filteredTools = body.tools?.filter((tool) => tool.trim() !== "");
  const query = querySearch(body, filteredSkills, presentation, filteredTools);

  const professionals = await ProfessionalInfo.findAll(query);
  if (professionals.length) {
    const usersIds = professionals.map((professional) => professional.user_id);
    return await Users.findAll({
      attributes: ["fullname", "avaliation", "email", "phone"],
      where: {
        active: true,
        id: {
          [Op.in]: usersIds,
        },
      },
      include: [
        {
          model: ProfessionalInfo,
          required: true,
        },
      ],
      order: [
        ["avaliation", "DESC"],
        ["bonus", "DESC"],
      ],
    });
  } else {
    return [];
  }
};
module.exports = {
  professionalIdService,
  professionalUserService,
  professionalCreateService,
  professionalUpdateService,
  professionalUserUpdateService,
  professionalSearchService,
};
