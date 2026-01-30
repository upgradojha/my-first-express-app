import express from "express";

const app = express();
const PORT = 3000;

// Allow JSON body
app.use(express.json());

// ---------------- DATABASE (array) ----------------
let users = [];
let id = 1;

// ---------------- CREATE ----------------
// Logic: take data → add id → store
app.post("/users", (req, res) => {
  const newUser = {
    id: id,
    name: req.body.name
  };

  users.push(newUser);
  id++;

  res.json(newUser);
});

// ---------------- READ ----------------
// Logic: just return array
app.get("/users", (req, res) => {
  res.json(users);
});

// ---------------- UPDATE ----------------
// Logic: find user → change value

app.put('/users/:userId', (req, res) => {
  const userId = parseInt(req.params.userId); // Convert string param to number
  const newName = req.body.name;

  const userToUpdate = users.find(user => user.id === userId);

  if (userToUpdate) {
    userToUpdate.name = newName;
    return res.json(userToUpdate); // Respond with the updated user
  } else {
    // If user not found, send a 404 response
    return res.status(404).json({ message: 'User not found' });
  }
});

// ---------------- DELETE ----------------
// Logic: remove matching id
app.delete("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  users = users.filter(user => user.id !== userId);

  res.json({ message: `User which name is ${req.body.name} is finally deleted form the database deleted` });
});

// ---------------- SERVER ----------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
