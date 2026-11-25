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
                name: "Rathnamma",
                phone: "8904671173",
                password: "Rathn6ma24",
                role: "warden",
                schoolId: "SCH006"
            },
            {
                name: "Anilkumar",
                phone: "9448777877",
                password: "Anil7kr89",
                role: "warden",
                schoolId: "SCH007"
            },
            {
                name: "Raghavendra P L",
                phone: "8105860522",
                password: "Ragha5pl12",
                role: "warden",
                schoolId: "SCH008"
            },
            {
                name: "Nelamma N",
                phone: "7975893879",
                password: "Nelam9n56",
                role: "warden",
                schoolId: "SCH009"
            },
            {
                name: "Devendra Yalwar",
                phone: "7204708159",
                password: "Deven3yw78",
                role: "warden",
                schoolId: "SCH010"
            },
            {
                name: "Shruthi T M",
                phone: "9110834655",
                password: "Shrut4tm34",
                role: "warden",
                schoolId: "SCH011"
            },
            {
                name: "Poornima",
                phone: "8197801357",
                password: "Poorn8ma67",
                role: "warden",
                schoolId: "SCH012"
            },
            {
                name: "Gajendra H K",
                phone: "7019922920",
                password: "Gajen2hk45",
                role: "warden",
                schoolId: "SCH013"
            },
            {
                name: "Shwetha S",
                phone: "7411971061",
                password: "Shwet6s90",
                role: "warden",
                schoolId: "SCH014"
            },
            {
                name: "Shruthi B R",
                phone: "7353423391",
                password: "Shrut1br23",
                role: "warden",
                schoolId: "SCH015"
            },
            {
                name: "Geetha C R",
                phone: "9741053370",
                password: "Geeth7cr56",
                role: "warden",
                schoolId: "SCH016"
            },
            {
                name: "Usha A S",
                phone: "8660331315",
                password: "Ushaa3s78",
                role: "warden",
                schoolId: "SCH017"
            },
            {
                name: "Channakeshava",
                phone: "9611787204",
                password: "Chann1va23",
                role: "warden",
                schoolId: "SCH018"
            },
            {
                name: "Manjunath",
                phone: "9535813936",
                password: "Manju2th45",
                role: "warden",
                schoolId: "SCH019"
            },
            {
                name: "Shivu",
                phone: "9844342339",
                password: "Shivu3vu67",
                role: "warden",
                schoolId: "SCH020"
            },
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
