const router = require("express").Router();
const Payment = require("../models/Payment");

/* =========================
   ADD PAYMENT
========================= */
router.post("/add", async (req, res) => {
    try {
        const { propertyId, amount } = req.body;

        if (!propertyId || !amount) {
            return res.status(400).json({ message: "All fields required" });
        }

        const payment = new Payment({
            propertyId,
            amount
        });

        await payment.save();

        res.status(200).json({
            message: "Payment added successfully",
            payment
        });

    } catch (err) {
        res.status(500).json({
            message: "Error adding payment",
            error: err.message
        });
    }
});


/* =========================
   GET ALL PAYMENTS
========================= */
router.get("/all", async (req, res) => {
    try {
        const payments = await Payment.find();

        res.status(200).json(payments);

    } catch (err) {
        res.status(500).json({
            message: "Error fetching payments",
            error: err.message
        });
    }
});


/* =========================
   GET PAYMENTS BY PROPERTY
========================= */
router.get("/:propertyId", async (req, res) => {
    try {
        const payments = await Payment.find({
            propertyId: req.params.propertyId
        });

        res.status(200).json(payments);

    } catch (err) {
        res.status(500).json({
            message: "Error fetching property payments",
            error: err.message
        });
    }
});


/* =========================
   DELETE PAYMENT
========================= */
router.delete("/delete/:id", async (req, res) => {
    try {
        await Payment.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Payment deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: "Error deleting payment",
            error: err.message
        });
    }
});


module.exports = router;