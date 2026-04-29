import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

const users = [
  { id: 1, username: "john_doe" },
  { id: 2, username: "sara_khan" },
  { id: 3, username: "ali_dev" },
  { id: 4, username: "emma_codes" },
  { id: 5, username: "leo_tech" },
];

app.get("/users", (req, res) => {
  res.send(res.json(users));
});

app.post("/createUser", (req, res) => {
  const data = req.body;

  // Basic validation

  if (!data.username) {
    return res.status(400).json({
      status: "error",
      message: "username is required",
    });
  }

  const newUser = {
    id: users.length + 1,
    username: data.username,
  };

  users.push(newUser);

  res.status(201).json({
    updatedUsers: users,
    status: "success",
    message: "user created successfully",
  });
});

app.patch("/modifyUser/:userId", (req, res) => {
  const { userId } = req.params;
  const data = req.body;

  const index = users.findIndex((user) => user.id == userId);

  if (index === -1) {
    return res.json({
      status: "error",
      message: "user not found",
    });
  }

  users[index] = {
    ...users[index],
    ...data,
  };

  res.json({
    message: "modified successfully",
    status: "success",
    updatedUser: users[index],
  });
});

app.delete("/deleteUser/:userId", (req, res) => {
  const { userId } = req.params;
  const index = users.findIndex((user) => user.id == userId);

  if (index === -1) {
    return res.json({
      status: "error",
      message: "user not found",
    });
  }

  users.splice(index, 1);
  res.json({
    message: "deleted successfully",
    status: "success",
    updatedUser: users,
  });
});


app.get("/search",(req,res)=>{
  const querries = req.query
  const {username} = querries

  const [user]=users.filter(element=>element.username == username)

  user ? res.json(user) :  res.send("User Not found")
}) 

app.listen(PORT, () => {
  console.log(`app is live at : http://localhost:${PORT}`);
});
