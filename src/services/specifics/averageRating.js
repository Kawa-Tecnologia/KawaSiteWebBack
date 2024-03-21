const averageRating = (numbers) => {
  const totalNumbers = numbers.length;

  const sum = numbers.reduce((acc, curr) => acc + curr, 0);

  return sum / totalNumbers;
};

module.exports = averageRating;
