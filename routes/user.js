const express = require("express");
const { createUser, getUsers } = require("../../controllers/user");

const router = express.Router();

router.post("/", createUser);
router.get("/", getUsers);

module.exports = router;


// db_user Pivj5lQFoqvAt4HM

// mongodb+srv://<db_username>:<db_password>@node-api.go5yxax.mongodb.net/