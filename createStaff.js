const mongoose = require("./server/node_modules/mongoose");
const dotenv = require("./server/node_modules/dotenv");
const bcrypt = require("./server/node_modules/bcryptjs");

dotenv.config();

const Customer = require("./server/models/Customer");

const createStaff = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingStaff = await Customer.findOne({
      email: "staff@loyalty.com",
    });

    if (existingStaff) {
      console.log("Staff account already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("Staff@12345", 10);

    const staff = await Customer.create({
      fullName: "Staff Member",
      username: "staff",
      email: "staff@loyalty.com",
      password: hashedPassword,
      role: "staff",
      points: 0,
      status: "active",
    });

    console.log("Staff account created successfully.");
    console.log("Email:", staff.email);
    console.log("Password: Staff@12345");

    process.exit(0);
  } catch (error) {
    console.error("Error creating staff:", error.message);
    process.exit(1);
  }
};

createStaff();