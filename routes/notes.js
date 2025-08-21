import express from "express";
import Note from "../models/Note.js";

const router = express.Router();

function isAuth(req, res, next) {
  if (!req.session.userId) return res.redirect("/login");
  next();
}

router.get("/dashboard", isAuth, async (req, res) => {
  const notes = await Note.find({ userId: req.session.userId });
  res.render("dashboard", { notes });
});

router.post("/add", isAuth, async (req, res) => {
  const { title, content } = req.body;
  await Note.create({ title, content, userId: req.session.userId });
  res.redirect("/notes/dashboard");
});

router.post("/delete/:id", isAuth, async (req, res) => {
  await Note.deleteOne({ _id: req.params.id, userId: req.session.userId });
  res.redirect("/notes/dashboard");
});

export default router;
