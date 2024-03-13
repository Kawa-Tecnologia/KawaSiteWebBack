const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Users = require("../models/users");
const sequelize = require("../databases/postgres/index");
const SECRET_KEY = "secretpassword";

const LoginService = async (user, password) => {
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    let query = {
      login_success: false,
      login_attempts_failures: sequelize.literal(`login_attempts_failures + ${1}`),
    };
    if (user.login_attempts_failures === 0) {
      query = {
        login_success: false,
        last_login_attempt: new Date(),
        login_attempts_failures: sequelize.literal(`login_attempts_failures + ${1}`),
      };
    }
    await Users.update(query, {
      where: {
        id: user.id,
      },
    });
    throw new Error("Dados invalidos");
  }
  await Users.update(
    {
      login_success: true,
      login_attempts_failures: 0,
      last_login_attempt: new Date(),
    },
    {
      where: {
        id: user.id,
      },
    }
  );
  return jwt.sign(
    { id: user.id, fullname: user.fullname, email: user.email },
    SECRET_KEY,
    { expiresIn: "30m" }
  );
};

module.exports = LoginService;
