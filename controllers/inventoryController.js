const inventory = require("../model/inventoryData");

// Get All Items
const getItems = (req, res) => {
    let result = inventory;

    const { category, quantity, search } = req.query;

    if (category) {
        result = result.filter(
            item => item.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (quantity) {
        result = result.filter(
            item => item.quantity == quantity
        );
    }

    if (search) {
        result = result.filter(
            item => item.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    res.json({
        success: true,
        data: result
    });
};

// Get Single Item
const getItem = (req, res) => {

    const item = inventory.find(
        item => item.id == req.params.id
    );

    if (!item) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    res.json({
        success: true,
        data: item
    });
};

// Add Item
const addItem = (req, res) => {

    const { name, category, quantity } = req.body;

    const newItem = {
        id: Date.now(),
        name,
        category,
        quantity
    };

    inventory.push(newItem);

    res.status(201).json({
        success: true,
        data: newItem
    });

};

// Update Item
const updateItem = (req, res) => {

    const item = inventory.find(
        item => item.id == req.params.id
    );

    if (!item) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    item.name = req.body.name;
    item.category = req.body.category;
    item.quantity = req.body.quantity;

    res.json({
        success: true,
        data: item
    });

};

// Delete Item
const deleteItem = (req, res) => {

    const index = inventory.findIndex(
        item => item.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    inventory.splice(index, 1);

    res.json({
        success: true,
        message: "Item deleted successfully"
    });

};

module.exports = {
    getItems,
    getItem,
    addItem,
    updateItem,
    deleteItem
};
