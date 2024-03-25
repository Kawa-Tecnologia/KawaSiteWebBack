const POINTS = {
  loja: 2500,
  institu: 2000,
  pessoa: 2000,
  values: {
    1: 750,
    50: 1000,
    100: 1500,
    150: 2000,
    200: 3000,
    400: 5000,
    800: 10000,
    1000: 10000,
  },
};

function calculateDiscount(value, discount) {
  return value - (discount / 100) * value;
}

function calculatePoints(value) {
  let points = 0;
  for (const [threshold, pointValue] of Object.entries(POINTS.values)) {
    if (value >= Number(threshold)) {
      points = pointValue;
    } else {
      break;
    }
  }
  return points;
}

function calculatePointsForTerm(termInt, local) {
  const onlinePoints = {
    7: 2000,
    15: 2500,
    30: 3000,
  };

  let points = 2000;

  for (const [threshold, pointValue] of Object.entries(onlinePoints)) {
    if (termInt <= Number(threshold) && local === "online") {
      points = pointValue;
      break;
    }
  }

  return points;
}

function determinePoints(value, description, termInt, local, type) {
  let points = 0;
  if (description.includes("loja") || description.includes("e-commerce")) {
    points = POINTS["loja"];
  } else if (
    description.includes("institu") ||
    description.includes("pessoa")
  ) {
    points = POINTS["institu"];
  } else if (value > 0) {
    points = calculatePoints(value);
  } else if (termInt > 0) {
    points = calculatePointsForTerm(termInt, local);
  } else if (local === "in person") {
    points = 1000;
  } else {
    points = 1500;
  }
  return points;
}

const pointsNecessary = (value, term, description, type, local) => {
  const valueFloat = parseFloat(value);
  const termInt = parseInt(term);

  return determinePoints(valueFloat, description, termInt, local, type);
};

const pointsNecessaryWithDiscount = (requestDev) => {
  const DISCOUNTS = {
    7: 0.05,
    15: 0.1,
    30: 0.2,
    0: 0,
  };

  const today = new Date();
  const createdAt = new Date(requestDev.created_at);

  const diffTime = Math.abs(today - createdAt);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays <= 7) {
    return calculateDiscount(requestDev.calculateDiscount, DISCOUNTS[7]);
  } else if (diffDays <= 15) {
    return calculateDiscount(requestDev.calculateDiscount, DISCOUNTS[15]);
  } else if (diffDays <= 30) {
    return calculateDiscount(requestDev.calculateDiscount, DISCOUNTS[30]);
  } else {
    return requestDev.points_required;
  }
};
module.exports = { pointsNecessary, pointsNecessaryWithDiscount };
