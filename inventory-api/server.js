import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} request to ${req.url}`);
  next();
});

let items = [
  { id: 1, name: "Item 1", price: 100 },
  { id: 2, name: "Item 2", price: 200 }
];

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: "Simple Express API is running",
    endpoints: {
      getAll: "GET /items",
      getOne: "GET /items/:id",
      create: "POST /items",
      update: "PUT /items/:id",
      partialUpdate: "PATCH /items/:id",
      delete: "DELETE /items/:id"
    }
  });
});

// GET - Get all items
app.get('/items', (req, res) => {
  res.json({
    success: true,
    message: "Items retrieved successfully",
    data: items
  });
});

// GET - Get single item by ID
app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Item not found"
    });
  }

  res.json({
    success: true,
    message: "Item retrieved successfully",
    data: item
  });
});

// POST - Create new item
app.post('/items', (req, res) => {
    const { name, price } = req.body;
    
    if (typeof name !== "string" || typeof price !== "number"){
        return res.status(400).json({ 
            success: false, 
            message: "Name (string) and price (number) are required in the correct data type" 
        });
    }


    const newItem = {
        id: items.length ? Math.max(...items.map(i => i.id)) + 1 : 1,
        name,
        price
    };

    items.push(newItem);

    res.status(201).json({
        success: true,
        message: "Item created successfully",
        data: newItem
    });
});

// PUT - Update entire item
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;

  const index = items.findIndex(i => i.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Item not found"
    });
  }

  if (typeof name !== "string" || typeof price !== "number"){
        return res.status(400).json({ 
            success: false, 
            message: "Name (string) and price (number) are required in the correct data type for full update" 
        });
    }

  items[index] = { id, name, price };

  res.json({
    success: true,
    message: "Item updated successfully",
    data: items[index]
  });
});

// PATCH - Partial update
app.patch('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({ success: false, message: "Item not found" });
    }

    // 1. Destructure to prevent 'id' from being updated
    const { id: _, ...updates } = req.body;

    // 2. Optional: Basic validation for specific fields if they exist in the request
    if (updates.name !== undefined && typeof updates.name !== "string") {
        return res.status(400).json({ success: false, message: "Name must be a string" });
    }
    if (updates.price !== undefined && typeof updates.price !== "number") {
        return res.status(400).json({ success: false, message: "Price must be a number" });
    }

    // 3. Merge only the allowed updates
    items[index] = { ...items[index], ...updates };

    res.json({ 
        success: true, 
        message: "Item partially updated successfully", 
        data: items[index] 
    });
});

// DELETE - Delete item
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Item not found"
    });
  }

  const deletedItem = items.splice(index, 1)[0];

  res.json({
    success: true,
    message: "Item deleted successfully",
    data: deletedItem
  });
});


// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});