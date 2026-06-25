require("dotenv").config();
const bcrypt = require("bcryptjs");
const { connectDB } = require("./db");
const User = require("./models/User");

async function main() {
  await connectDB();

  const password = await bcrypt.hash("vsp123", 10);

  const users = [
    { email: "eic@vsp.com", name: "Ravi Kumar (EIC)", role: "EIC", deptSect: "Mechanical Maintenance" },
    { email: "hod@vsp.com", name: "Dr. Srinivas Rao (HOD)", role: "HOD", deptSect: "Mechanical Maintenance" },
    { email: "committee@vsp.com", name: "Committee Chair", role: "COMMITTEE", deptSect: "Procurement" },
    { email: "admin@vsp.com", name: "System Admin", role: "ADMIN", deptSect: "IT" },
  ];

  for (const u of users) {
    await User.findOneAndUpdate(
      { email: u.email },
      { ...u, password },
      { upsert: true, new: true }
    );
  }

  console.log("Seed complete. Demo logins (password: vsp123):");
  users.forEach((u) => console.log(`  ${u.role}: ${u.email}`));

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
