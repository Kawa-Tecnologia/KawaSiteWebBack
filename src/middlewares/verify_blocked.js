const redis = require("../databases/redis");
const BlockedAccess = require("../models/blocked_access");
const { Op } = require("sequelize");
const Users = require("../models/users");
async function checkAndBlockUser(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress;

  if (!req.body?.username) {
    return res.status(400).json({
      message: "O username não foi encontrado",
    });
  }
  //const key = `blocked:${ip}`;
  //const attemptsKey = `attempts:${ip}`;

  try {
    const isBlocked = await BlockedAccess.findOne({
      where: {
        ip: ip,
        analysis: {
          [Op.in]: ["suspect", "blocked"],
        },
        type: "login",
      },
    });

    //const isBlocked = await redis.get(key);
    if (isBlocked && new Date(isBlocked.blocked_at) >= new Date()) {
      console.log(`O usuário com o IP ${ip} está bloqueado.`);

      return res.status(400).json({
        message:
          "O usuário foi bloqueado. Deve aguardar 1 hora para poder logar novamente",
      });
    } else if (isBlocked && new Date(isBlocked.blocked_at < new Date())) {
      await BlockedAccess.update(
        {
          analysis: "released",
        },
        {
          where: {
            ip: ip,
          },
        }
      );
      await Users.update(
        {
          login_attempts_failures: 0,
        },
        {
          where: {
            email: req.body?.username,
          },
        }
      );
      next();
      return
    }
    const today = new Date();
    today.setHours(today.getHours() + 1);
    const body = req.body;
    const attemptsLimit = 3;
    if (body?.username) {
      const user = await Users.findOne({
        where: { email: body.username },
      });
      if (!user) {
        await BlockedAccess.create({
          ip: ip,
          email: body?.username,
          phone: body?.phone,
          reason: "Tentativa de logins simultaneos com falha",
          blocked_at: new Date(today),
          document_number: body?.document_number,
          type: "login",
          analysis: "suspect",
        });
        //await redis.set(key, "blocked", "EX", 3600);
        console.log(`O usuário com o IP ${ip} foi bloqueado.`);
        return res.status(400).json({
          message:
            "O usuário foi bloqueado. Deve aguardar 1 hora para poder logar novamente",
        });
      }
      if (
        user.login_attempts_failures >= attemptsLimit &&
        !user.login_success
      ) {
        await BlockedAccess.create({
          ip: ip,
          email: user?.email,
          phone: user?.phone,
          reason: "Tentativa de logins simultaneos com falha",
          blocked_at: new Date(today),
          document_number: user?.document_number,
          type: "login",
          analysis: "suspect",
        });
        //await redis.set(key, "blocked", "EX", 3600);
        console.log(`O usuário com o IP ${ip} foi bloqueado.`);
        return res.status(400).json({
          message:
            "O usuário foi bloqueado. Deve aguardar 1 hora para poder logar novamente",
        });
      }
    }
    next();
  } catch (error) {
    return res.status(400).json({
      message: "Erro ao verificar e bloquear o usuário:",
      error,
    });
  }
}

module.exports = checkAndBlockUser;
