import mongoose from "mongoose";
const categories = ["Women's Rights", "Government Schemes", "Helplines", "Support Organizations"];
const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: categories },
  description: { type: String, required: true, minlength: 20, trim: true },
  contactNumber: { type: String, trim: true, default: "" },
  websiteLink: {
    type: String, trim: true, default: "",
    validate: { validator: v => !v || /^https?:\/\/.+\..+/.test(v), message: "Enter a valid URL including https://" }
  },
  dateAdded: { type: Date, default: Date.now }
}, { timestamps: true });
export { categories };
export default mongoose.model("Resource", resourceSchema);
