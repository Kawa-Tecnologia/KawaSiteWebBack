const ProfessionalInfos = require("../models/professional");
const User = require("../models/users");
const { pointCreateService } = require("./specifics/points");
const sequelize = require("../databases/postgres/index");
const sendMail = require("./specifics/mail");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {
  professionalUserUpdateService,
  professionalUserService,
  professionalCreateService,
} = require("./professional");
const { Op } = require("sequelize");
const Address = require("../models/addresses");
const Tag = require("../models/tags");
const Recommendations = require("../models/recommendations");
const Review = require("../models/reviews");
const userIdService = async (id) => {
  const user = await User.findOne({
    where: {
      id: id,
    },
  });
  return user;
};

const userParamService = async (param) => {
  const user = await User.findOne({
    where: param,
  });
  return user;
};

const userProfessionalService = async (email) => {
  const user = await User.findOne({
    where: { email: email, active: true },
    include: [
      {
        model: Address,
        required: false,
      },
      {
        model: ProfessionalInfos,
        include: [
          {
            model: Tag,
            required: true,
          },
        ],
        required: false,
        attributes: [
          "fantasy_name",
          "user_id",
          "name",
          "job_title",
          "company",
          "document_number",
          "experience_years",
          "skills",
          "tools",
          "cv_link",
          "profile_linkedin",
          "profile_github",
          "url",
          "presentation",
          "tag_id",
          "imageSrc",
        ],
      },
    ],
  });

  if (user) {
    user.recommendation = await Recommendations.findOne({
      where: {
        recommendation: user.email,
        status: "APPROVED",
      },
    });
  }

  return user;
};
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

const userCreateService = async (body, ip) => {
  const salt = await bcrypt.genSalt(8);
  body.password = await bcrypt.hash(body.password, salt);
  body.ip_adress = ip;
  const address = await Address.create({ zip_code: body.cep });
  body.addresses_id = address.id;
  body.points = 0;
  body.active = body.active === undefined ? true : body.active;
  if (body.type === "platform") {
    body.plan_id = 1;
  } else if (body.type === "service") {
    body.plan_id = 5;
  }
  const user = await User.create(body);

  if (body.recommendation) {
    await Recommendations.create({
      user_id: user.id,
      recommendation: body.recommendation,
      status: "REQUESTED",
      discount_percentage: 10,
    });
  }
  if (body.ProfessionalInfo) {
    if (typeof body.ProfessionalInfo.skills === "string") {
      body.ProfessionalInfo.skills = body.ProfessionalInfo.skills.split(", ");
    }
    if (typeof body.ProfessionalInfo.tools === "string") {
      body.ProfessionalInfo.tools = body.ProfessionalInfo.tools.split(", ");
    }
    body.ProfessionalInfo.tag_id = parseInt(body.ProfessionalInfo.tag_id);
    body.ProfessionalInfo.experience_years = parseInt(
      body.ProfessionalInfo.experience_years
    );
    body.ProfessionalInfo.user_id = user.id;
    await ProfessionalInfos.create(body.ProfessionalInfo);
  }
  return user;
};

const userRecoveryService = async (email) => {
  const SECRET_KEY = "secretpassword1";

  const token = jwt.sign({ email: email }, SECRET_KEY, { expiresIn: "5m" });

  const filePath = path.join(
    __dirname,
    "../assets/templates/reset-password.html"
  );

  let html = fs.readFileSync(filePath, "utf8");
  html = html.replace("{{USER_EMAIL}}", email);
  html = html.replace("{{URL_FRONT}}", process.env.URL_FRONT);

  await sendMail(email, "Recuperação de Senha", html);

  return token;
};

const userUpdatePasswordService = async (email, password) => {
  const salt = await bcrypt.genSalt(8);
  const hash = await bcrypt.hash(password, salt);
  await User.update(
    { password: hash },
    {
      where: {
        email: email,
      },
    }
  );

  const filePath = path.join(
    __dirname,
    "../assets/templates/reset-password.html"
  );

  let html = fs.readFileSync(filePath, "utf8");
  html = html.replace("{{USER_EMAIL}}", email);
  html = html.replace("{{URL_FRONT}}", process.env.URL_FRONT);

  await sendMail(email, "Recuperação de Senha", html);

  return "ok";
};

const userUpdateService = async (id, body) => {
  if (body.points) {
    if (body.type === "CREDIT") {
      await User.update(
        { points: sequelize.literal(`points + ${body.points}`) },
        {
          where: {
            id: id,
          },
        }
      );
    } else {
      await User.update(
        { points: sequelize.literal(`points - ${body.points}`) },
        {
          where: {
            id: id,
          },
        }
      );
    }
    await pointCreateService(id, body.points, body.type);
  } else {
    if (body.userData) {
      await User.update(body.userData, {
        where: {
          id: id,
        },
      });
    } else {
      await User.update(body, {
        where: {
          id: id,
        },
      });
    }
    if (body.ProfessionalInfo) {
      const bodyProfessional = body.ProfessionalInfo;
      const professionalUser = await professionalUserService(id);
      if (professionalUser) {
        await professionalUserUpdateService(id, bodyProfessional);
      } else {
        bodyProfessional.user_id = parseInt(id);
        await professionalCreateService(bodyProfessional);
      }
    }
    if (body.Address) {
      const bodyAddress = body.Address;
      if (body.userData.Address.id) {
        await Address.update(bodyAddress, {
          where: {
            id: body.userData.Address.id,
          },
        });
      } else {
        await Address.create(bodyAddress);
      }
    }
  }
  return "ok";
};

const userDeleteService = async (id) => {
  return await User.update(
    { active: false },
    {
      where: {
        id: id,
      },
    }
  );
};

module.exports = {
  userIdService,
  userParamService,
  userCreateService,
  userUpdateService,
  userDeleteService,
  usersService,
  userRecoveryService,
  userUpdatePasswordService,
  userProfessionalService,
};
