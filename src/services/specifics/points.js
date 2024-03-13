const Points = require("../../models/points");
const User = require("../../models/users");

const pointService = async (userId) => {
  const user = await User.findOne({
    where: {
      id: userId,
    },
  });
  return user.points;
};

const pointCreateService = async (userId, points, type) => {
  const body = {
    user_id: parseInt(userId),
    points_acquired: points,
    amount_paid: points / 100,
    status: "APPROVED",
    type: type,
  };
  await Points.create(body);
};

const pointUpdateService = async (id, points) => {
  await Points.update(
    { points: sequelize.literal(`points + ${points}`) },
    {
      where: {
        id: id,
      },
    }
  );
};

const pointUpdateForQueryService = async (id, queryUpdate) => {
  await Points.update(query, {
    where: {
      id: id,
    },
  });
};

const pointDeleteService = async (id) => {
  await Points.update(
    { status: "CANCELLED" },
    {
      where: {
        id: id,
      },
    }
  );
};

module.exports = {
  pointService,
  pointCreateService,
  pointUpdateService,
  pointUpdateForQueryService,
  pointDeleteService,
};
