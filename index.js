const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());
const users = [
  { id: 10, name: "Sabbir Hasan" },
  { id: 11, name: "Sabbir Hasan" },
];

app.get("/", (req, res) => {
  res.send("Server Always running!");
});

app.get("/users", async (req, res) => {
  res.send(users);
});

app.post("/users", async (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };
  users.push(newUser);
  res.status(200).json({
    success: true,
    message: "User added successfully ",
    data: newUser,
  });
});


// updated user data
app.put("/users/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const query = users.findIndex((user) => user.id == id);
  if (query === -1)
    return res.status(404).json({ success: false, message: "User not found" });
  users[query] = {
    ...users[query],
    ...req.body,
  };
  res.json({
    success: true,
    message: "User data updated",
    data: users[query],
  });
});


// specific one data deleted
app.delete("/users/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  console.log(id);
  // const query = {id: new Object(id)}

  const query = users.findIndex((user) => user.id === id);
  if (query === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found ",
    });
  }
  const deletedUser = users.splice(query, 1);
  res.status(200).json({
    success: true,
    message: "User deleted successfully",
    data: deletedUser[0],
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
