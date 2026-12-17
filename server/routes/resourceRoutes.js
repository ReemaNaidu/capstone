import { Router } from "express";
import Resource from "../models/Resource.js";
import requireAdmin from "../middleware/auth.js";

const router = Router();

// Public endpoints
router.get("/", async (req, res, next) => {
  try {
    const { search = "", category = "" } = req.query;
    const filter = {};
    if (search) filter.title = { $regex: search, $options: "i" };
    if (category) filter.category = category;
    res.json(await Resource.find(filter).sort({ dateAdded: -1 }));
  } catch (err) { next(err); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const item = await Resource.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Resource not found" });
    res.json(item);
  } catch (err) { next(err); }
});

// Admin-only endpoints
router.post("/", requireAdmin, async (req, res, next) => {
  try { res.status(201).json(await Resource.create(req.body)); }
  catch (err) { next(err); }
});
router.put("/:id", requireAdmin, async (req, res, next) => {
  try {
    const item = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: "Resource not found" });
    res.json(item);
  } catch (err) { next(err); }
});
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    const item = await Resource.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Resource not found" });
    res.json({ message: "Resource deleted" });
  } catch (err) { next(err); }
});
export default router;
