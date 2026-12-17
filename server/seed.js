import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";
import Resource from "./models/Resource.js";
dotenv.config();

const samples = [
  { title: "Protection of Women from Domestic Violence Act", category: "Women's Rights", description: "The law provides civil remedies and protection for women facing domestic violence, including protection orders, residence orders and access to support services.", websiteLink: "https://wcd.gov.in/" },
  { title: "National Commission for Women", category: "Women's Rights", description: "The National Commission for Women works to protect and promote the rights of women and provides information about complaint support and legal safeguards.", websiteLink: "https://ncw.nic.in/" },
  { title: "Pradhan Mantri Matru Vandana Yojana", category: "Government Schemes", description: "A maternity benefit scheme that provides eligible pregnant and lactating women financial assistance subject to the scheme guidelines.", websiteLink: "https://wcd.gov.in/" },
  { title: "One Stop Centre Scheme", category: "Government Schemes", description: "One Stop Centres support women affected by violence by facilitating access to medical, legal, police, counselling and temporary shelter services.", websiteLink: "https://wcd.gov.in/" },
  { title: "Women Helpline", category: "Helplines", description: "The Women Helpline provides support and referral information for women who need assistance. If there is immediate danger, contact local emergency services.", contactNumber: "181", websiteLink: "https://www.india.gov.in/" },
  { title: "Emergency Response Support System", category: "Helplines", description: "The national emergency response number can be used to request urgent assistance from emergency services across India.", contactNumber: "112", websiteLink: "https://112.gov.in/" },
  { title: "National Commission for Women – Complaint Support", category: "Support Organizations", description: "The National Commission for Women provides an online route to submit complaints and find information about support available to women.", websiteLink: "https://ncw.nic.in/" },
  { title: "Sakhi One Stop Centre", category: "Support Organizations", description: "One Stop Centres connect women affected by violence with coordinated support such as counselling, legal aid, medical assistance and temporary shelter.", websiteLink: "https://wcd.gov.in/" }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const existing = await Admin.findOne({ email });
  if (!existing) {
    const hash = await bcrypt.hash(password, 12);
    await Admin.create({ name: process.env.ADMIN_NAME || "Portal Administrator", email, password: hash, role: "admin" });
    console.log(`Admin created: ${email}`);
  } else console.log("Admin already exists; leaving it unchanged.");
  if (await Resource.countDocuments() === 0) {
    await Resource.insertMany(samples);
    console.log("Inserted 8 sample resources.");
  } else console.log("Resources already exist; sample data not inserted.");
} catch (err) { console.error(err); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
