const express = require("express");

const router = express.Router();

const {
    getItems,
    getItem,
    addItem,
    updateItem,
    deleteItem
} = require("../controllers/inventoryController");

const validateItem = require("../middleware/validation");


router.get("/", getItems);

router.get("/:id", getItem);

router.post("/", validateItem, addItem);

router.put("/:id", validateItem, updateItem);

router.delete("/:id", deleteItem);

module.exports = router;