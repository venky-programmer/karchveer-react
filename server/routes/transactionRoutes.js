import express from "express";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  uploadReceipt,
} from "../controllers/transactionController.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getTransactions)
  .post(upload.single("receiptFile"), createTransaction);

router.post("/upload-receipt", upload.single("receiptFile"), uploadReceipt);

router
  .route("/:id")
  .put(upload.single("receiptFile"), updateTransaction)
  .delete(deleteTransaction);

export default router;

