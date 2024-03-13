const POINTS = {
  loja: 2500,
  institu: 2000,
  pessoa: 2000,
  values: {
    0: 750,
    50: 1000,
    100: 1500,
    150: 2000,
    200: 3000,
    400: 5000,
    800: 10000,
    1000: 10000,
  },
};

const DISCOUNTS = {
  7: 0.05,
  15: 0.1,
  30: 0.2,
};

function calculateDiscount(value, discount) {
  return value - (discount / 100) * value;
}

function calculatePoints(value, discounts, threshold) {
  let discount = 0;
  for (const [days, percent] of Object.entries(discounts)) {
    if (threshold <= days) {
      discount = percent;
      break;
    }
  }
  return calculateDiscount(value, discount);
}

function calculatePointsForTerm(termInt, local) {
  const onlinePoints = {
    7: 2000,
    15: 2500,
    30: 3000
  };

  const threshold = Object.keys(onlinePoints).find(threshold => termInt < parseInt(threshold));

  if (threshold && local === 'online') {
    return onlinePoints[threshold];
  } else {
    return 2000; 
  }
}

function determinePoints(value, title, description, termInt, local) {
  let points = 0;
  if (
    title.includes("loja") ||
    title.includes("e-commerce") ||
    description.includes("loja") ||
    description.includes("e-commerce")
  ) {
    points = POINTS["loja"];
  } else if (
    title.includes("institu") ||
    description.includes("institu") ||
    title.includes("pessoa") ||
    description.includes("pessoa")
  ) {
    points = POINTS["institu"];
  } else if (value > 0) {
    for (const [threshold, discount] of Object.entries(DISCOUNTS)) {
      points = calculatePoints(value, discount, threshold);
    }
  } else if (termInt > 0) {
    points = calculatePointsForTerm(termInt, local);
  } else if (local === "in person") {
    points = 1000;
  } else {
    points = 2000;
  }
  return points;
}

const pointsNecessary = (
  value,
  term,
  title,
  description,
  type,
  local,
  created_at
) => {
  const valueFloat = parseFloat(value);
  const termInt = parseInt(term);

  const today = new Date();
  const diffTime = Math.abs(today - created_at);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 7) {
    return determinePoints(valueFloat, title, description, termInt, local);
  } else if (diffDays <= 15) {
    return calculateDiscount(
      determinePoints(valueFloat, title, description, termInt, local),
      5
    );
  } else if (diffDays <= 30) {
    return calculateDiscount(
      determinePoints(valueFloat, title, description, termInt, local),
      10
    );
  } else {
    return calculateDiscount(
      determinePoints(valueFloat, title, description, termInt, local),
      20
    );
  }
};

module.exports = pointsNecessary;
