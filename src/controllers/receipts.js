const {
  receiptIdService,
  receiptsPerParamsService,
  receiptCreateService,
  receiptUpdateService,
  receiptUpdateForReceiveService,
  receiptDeleteService,
  receiptsForExcelService,
} = require("../services/receipts");
const createLogs = require("../services/specifics/createLogs");
const receiptIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const receipt = await receiptIdService(id);
    res.status(200).json({
      message: "Recebimento encontrado",
      receipt,
    });
  } catch (error) {
    await createLogs("receiptIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const receiptsForExcelController = async (req, res) => {
  try {
    if (
      !req.body?.receive_user_id ||
      !req.body?.userEmail ||
      !req.body?.userName
    ) {
      res.status(400).json({
        message: "User não encontrada",
      });
    }

    const { receive_user_id, userEmail, userName } = req.body;
    await receiptsForExcelService(receive_user_id, userEmail, userName);

    res.status(200).json({
      message: "Recebimento exportado com sucesso",
    });
  } catch (error) {
    await createLogs("receiptsForExcelController", error);

    res.status(400).json({ message: error.message });
  }
};

const receiptsPerParamsController = async (req, res) => {
  try {
    if (!req.query) {
      res.status(400).json({
        message: "Query não encontrada",
      });
    }
    const receipts = await receiptsPerParamsService(req.query);
    res.status(200).json({
      message: "Recebimento atualizado com sucesso",
      receipts,
    });
  } catch (error) {
    await createLogs("receiptsPerParamsController", error);

    res.status(400).json({ message: error.message });
  }
};

const receiptCreateController = async (req, res) => {
  try {
    if (!req.body) {
      res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;
    await receiptCreateService(body);
    res.status(201).json({
      message: "Recebimento criado com sucesso",
    });
  } catch (error) {
    await createLogs("receiptCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const receiptUpdateController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    if (!req.body) {
      res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const { id } = req.params;
    const bodyUpdate = req.body;
    await receiptUpdateService(id, bodyUpdate);
    res.status(200).json({
      message: "Recebimento atualizado com sucesso",
    });
  } catch (error) {
    await createLogs("receiptUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

const receiptUpdateForReceiveController = async (req, res) => {
  try {
    if (!req.query) {
      return res.status(400).json({
        message: "Query não encontrado",
      });
    }
    if (!req.body) {
      res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const { receive_user_id } = req.query;
    const body = req.body;

    await receiptUpdateForReceiveService(receive_user_id, body);
    res.status(200).json({
      message: "Recebimento atualizado com sucesso",
    });
  } catch (error) {
    await createLogs("receiptUpdateForReceiveController", error);

    res.status(400).json({ message: error.message });
  }
};

const receiptDeleteController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    await receiptDeleteService(id);
    res.status(200).json({
      message: "Recebimento cancelado com sucesso",
    });
  } catch (error) {
    await createLogs("receiptDeleteController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  receiptIdController,
  receiptCreateController,
  receiptsPerParamsController,
  receiptUpdateController,
  receiptUpdateForReceiveController,
  receiptDeleteController,
  receiptsForExcelController,
};
