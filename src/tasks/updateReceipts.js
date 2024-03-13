const Project = require("../models/projects");
const Receipt = require("../models/receipts");
const { addMonths, isBefore, startOfMonth, startOfDay } = require("date-fns");

const updateReceipts = async () => {
  const projects = await Project.findAll({
    where: {
      accomplished: true,
      paid: false,
    },
  });

  for (const project of projects) {
    const receipts = await Receipt.findAll({
      where: {
        project_id: project.id,
      },
    });

    const firstEightReceipts = receipts.slice(0, 8);
    let date_pay;

    const currentDate = new Date();
    const currentDay = currentDate.getDate();

    const firstDayOfMonth = startOfDay(startOfMonth(currentDate));
    const fifteenthDayOfMonth = new Date(firstDayOfMonth);
    fifteenthDayOfMonth.setDate(15);

    if (isBefore(currentDate, fifteenthDayOfMonth)) {
      date_pay = addMonths(currentDate, 1);
      date_pay.setDate(5);
    } else {
      date_pay = addMonths(currentDate, 2);
      date_pay.setDate(5);
    }

    for (const firstEightReceipt of firstEightReceipts) {
      const rate = 0.85;
      const amount = (firstEightReceipt.points * rate) / 100;

      await Receipt.update(
        { rate: rate, amount: amount, date_pay: date_pay },
        {
          where: {
            project_id: firstEightReceipt.id,
          },
        }
      );
    }
    const remainingReceipts = receipts.slice(8);

    for (const remainingReceipt of remainingReceipts) {
      const rate = 0.85;
      const amount = (remainingReceipt.points * rate) / 100;

      await Receipt.update(
        { rate: 85, amount: amount, date_pay: date_pay },
        {
          where: {
            project_id: remainingReceipt.id,
          },
        }
      );
    }
  }
};

module.exports = { updateReceipts };
