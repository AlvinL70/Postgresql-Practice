const db = require("../db/queries");

async function getUsernames(req, res) {
    const { search } = req.query;
    if (search) {
        const searchResults = await db.searchUsernames(search);
        console.log("Search results: ", searchResults);
        res.send("Search results: " + searchResults.map(user => user.username).join(", "));
        return;
    }
    const usernames = await db.getAllUsernames();
    console.log("Usernames: ", usernames);
    res.send("Usernames: " + usernames.map(user => user.username).join(", "));
}

async function createUsernameGet(req, res) {
    res.render("createUser", { title: "Create User" });
}

async function createUsernamePost(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
}

async function deleteUsernames(req, res) {
    await db.deleteAllUsernames();
    res.redirect("/");
}

module.exports = {
  getUsernames,
  createUsernameGet,
  createUsernamePost,
  deleteUsernames,
};
