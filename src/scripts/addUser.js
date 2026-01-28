import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const addUsers = async () => {
    try {
        await connectDB();

        const users = [
            {
                name: "Malleshappa",
                phone: "9611342523",
                password: "Mallesh@123",
                role: "warden",
                schoolId: "SCH003"
            },
            {
                name: "Bhagyaraj",
                phone: "9980258771",
                password: "Bhagyaraj@123",
                role: "warden",
                schoolId: "SCH004"
            },
            {
                name: "Annapurna M",
                phone: "9035673530",
                password: "Annapurna@123",
                role: "warden",
                schoolId: "SCH005"
            }
        ];

        console.log("Adding users to database...\n");

        for (const userData of users) {
            // Check if user already exists
            const existingUser = await User.findOne({ phone: userData.phone });
            if (existingUser) {
                console.log(`⚠️ User ${userData.name} (${userData.phone}) already exists, skipping...`);
                continue;
            }

            // Hash password and create user
            const hashedPassword = await bcrypt.hash(userData.password, 10);

            await User.create({
                ...userData,
                password: hashedPassword
            });

            console.log(`✅ Created: ${userData.name}`);
            console.log(`   📞 Phone: ${userData.phone}`);
            console.log(`   🔑 Password: ${userData.password}`);
            console.log(`   👤 Role: ${userData.role}`);
            console.log(`   🏫 School: ${userData.schoolId}\n`);
        }

        console.log("✅ Done!");
        process.exit(0);
    } catch (error) {
        console.error("Error adding users:", error);
        process.exit(1);
    }
};

addUsers();
