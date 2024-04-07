module.exports.date = (date) => {
  const formattedDate = date.toISOString().split("T")[0];
  return formattedDate;
};
