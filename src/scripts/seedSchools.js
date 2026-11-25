import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import School from "../models/School.js";

dotenv.config();

const schools = [
  // Anekal
  {
    schoolId: "MWD020",
    licenseNumber: "MWD020",
    name: "Post-Boys Hostel-Minority Post Matric Boys Hostel-Post matric minority boys hostel Hulimangala ( Bannerghatta) Near bharat petroleum bunk, Hulimangala main road-560105",
    district: "Anekal"
  },
  
  // EAST
  {
    schoolId: "MWD021",
    licenseNumber: "MWD021",
    name: "Post-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel, K.R Puram 1 Batteshwara Swami Temple road, near Bidarahalli Dargha Bidarahalli, Bangalore East Taluk - 560049",
    district: "EAST"
  },
  {
    schoolId: "MWD022",
    licenseNumber: "MWD022",
    name: "Post-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel , K.R Puram 2 Batteshwara Swami Temple road, near Bidarahalli Dargha Bidarahalli, Bangalore East Taluk - 560049",
    district: "EAST"
  },

  // NORTH
  {
    schoolId: "MWD023",
    licenseNumber: "MWD023",
    name: "Post-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel, V.Nagenahalli Hesarughatta Main Road Medi Agrahara Medi Agrahara-560094",
    district: "NORTH"
  },
  {
    schoolId: "MWD024",
    licenseNumber: "MWD024",
    name: "Post Matric-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel, Kanakanagar Medi Agrahara Hesarughatta Main Road Medi Agrahara-560094",
    district: "NORTH"
  },
  {
    schoolId: "MWD025",
    licenseNumber: "MWD025",
    name: "Post Matric-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel, Dinnur Hesarughatta Main Road Medi Agrahara 560094",
    district: "NORTH"
  },
  {
    schoolId: "MWD026",
    licenseNumber: "MWD026",
    name: "Post-Girls Hostel-Minority Post Matric Girls Hostel-Minority Post Matric Girls Hostel, Cubbonpete , Hameed Sha complex-560002",
    district: "NORTH"
  },
  {
    schoolId: "MWD027",
    licenseNumber: "MWD027",
    name: "Post-Girls Hostel-Minority Post Matric Girls Hostel-Minority Post Matric Girls Hostel,Subedar Chatram Road Sheshadripuram Sheshadripuram-560020",
    district: "NORTH"
  },
  {
    schoolId: "MWD387",
    licenseNumber: "MWD387",
    name: "Post-Boys Hostel-Post Metric Boys Hostel, Hebbal Bangalore North-No.2/45,/ 1,2,3 Dinnur main road, RT Nagar, Bangalore -560032",
    district: "NORTH"
  },
  {
    schoolId: "MWD388",
    licenseNumber: "MWD388",
    name: "Post-Boys Hostel-Post Metric Boys Hostel, Govindarajnagar, Bangalore North-No.1, B L layout, Anjananagar, Vishwaneedam Post, Magadi Main Road, Bangalore – 560091",
    district: "NORTH"
  },
  {
    schoolId: "MWD389",
    licenseNumber: "MWD389",
    name: "Post-Boys Hostel-Post Metric Boys Hostel, Bytarayanapura, Bangalore North-No.2/45,/ 1,2,3 Dinnur main road, RT Nagar, Bangalore -560032",
    district: "NORTH"
  },
  {
    schoolId: "MWD401",
    licenseNumber: "MWD401",
    name: "Post-Girls Hostel-Minority Post Matric Girls Hostel-LNP Eagle View mansion #118/3 Ullalu, Manganahalli cross, Byraveshwaranagara, Bangalore - 560056",
    district: "NORTH"
  },
  {
    schoolId: "MWD402",
    licenseNumber: "MWD402",
    name: "Post-Girls Hostel-Post Metric Girls Hostel, Hebbal, Bangalore North-No.30/1, V Nagenahalli Main Road, Guddadahalli, RT Nagar, Bangalore -560032",
    district: "NORTH"
  },
  {
    schoolId: "MWD405",
    licenseNumber: "MWD405",
    name: "Post-Boys Hostel-Minority Post Matric Boys Hostel-No.40/41, Pipeline Cross, Gollarahatti, Madhavanagar, 4th Corss, Magadi Main Road Bangalore -560091",
    district: "NORTH"
  },
  {
    schoolId: "MWD406",
    licenseNumber: "MWD406",
    name: "Post-Girls Hostel-Post Metric Girls Hostel, Yalahanka Bangalore North-No.32, 1st stage, 1st main, KHB colony, Aghahara dasarahalli, Bangalore-560079",
    district: "NORTH"
  },
  {
    schoolId: "MWD407",
    licenseNumber: "MWD407",
    name: "Post-Boys Hostel-Post Metric Boys Hostel, Shivajinagar, Bangalore North-No.40/41, Pipeline Cross, Gollarahatti, Madhavanagar, 4th Corss, Magadi Main Road Bangalore -560091",
    district: "NORTH"
  },
  {
    schoolId: "MWD408",
    licenseNumber: "MWD408",
    name: "Post-Girls Hostel-Post Metric Girls Hostel, Malleshwaram Bangalore North-No.32, 1st stage, 1st main, KHB colony, Aghahara dasarahalli, Bangalore-560079",
    district: "NORTH"
  },
  {
    schoolId: "MWD-WWH-NORTH",
    licenseNumber: "MWD-WWH-NORTH",
    name: "Minority working Women Hostel ,Subedar Chatram Road Sheshadripuram Sheshadripuram-560020",
    district: "NORTH"
  },

  // SOUTH
  {
    schoolId: "MWD029",
    licenseNumber: "MWD029",
    name: "Post Matric-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel, #4, 9TH BLOCK Vishveshwaraya Layout Mallathahalli Mallathahalli-560056",
    district: "SOUTH"
  },
  {
    schoolId: "MWD030",
    licenseNumber: "MWD030",
    name: "Post Matric-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel, 02/05, Amma pla 60 Ft Road, 15th Cross Malagala Malagala-560091",
    district: "SOUTH"
  },
  {
    schoolId: "MWD031",
    licenseNumber: "MWD031",
    name: "Post Matric-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel, Dinnepalya Mainroad Hommadevanahalli Hommadevanahalli-560083",
    district: "SOUTH"
  },
  {
    schoolId: "MWD032",
    licenseNumber: "MWD032",
    name: "Post-Girls Hostel-Minority Post Matric Girls Hostel-Minority Post Matric Girls Hostel, Printing Prest Road, Jnanabharati Campus-1 Jnanabharati, Bangalore-560056-560061",
    district: "SOUTH"
  },
  {
    schoolId: "MWD033",
    licenseNumber: "MWD033",
    name: "Post Matric-Girls Hostel-Minority Post Matric Girls Hostel-Minority Post Matric Girls Hostel, NO 1 5TH BLOCK Vishveshwaraya Layout Mallathahalli Mallathahalli-560056",
    district: "SOUTH"
  },
  {
    schoolId: "MWD034",
    licenseNumber: "MWD034",
    name: "Post-Girls Hostel-Minority Post Matric Girls Hostel-Minority Post Matric Girls Hostel, Printing Press Road Jnana Bharati Campus -2 jnana Bharati-560056",
    district: "SOUTH"
  },
  {
    schoolId: "MWD409",
    licenseNumber: "MWD409",
    name: "Post-Boys Hostel-Minority Post Matric Boys Hostel-Minority Post Matric Boys Hostel Sunkadakatte, Hegganahalli Cross, Magadi Main Road, Bangalore-560091-560082",
    district: "SOUTH"
  },
  {
    schoolId: "MWD410",
    licenseNumber: "MWD410",
    name: "Post-Boys Hostel-Minority Post Matric Boys Hostel-MWD410-Post-Boys-Hostel-Minority Post-Matric Boys Hostel Sunkadakatte, Hegganahalli Cross, Magadi Main Road, Bangalore-560091",
    district: "SOUTH"
  },
  {
    schoolId: "MWD-WWH-SOUTH",
    licenseNumber: "MWD-WWH-SOUTH",
    name: "Minority working Women Hostel ,No.117/9, Peenya 2nd Stage, Rajgopal Nagar, 1st main Road, Peenya, Bangalore",
    district: "SOUTH"
  },
  {
    schoolId: "SCH018",
    licenseNumber: "SCH018",
    name: "Minority Morarji Desai Residential School, Periyapatna",
    district: "Mysuru"
  },
  {
    schoolId: "SCH019",
    licenseNumber: "SCH019",
    name: "Dr. APJ Abdul Kalam Residential School, Doddakanya",
    district: "Mysuru"
  },
  {
    schoolId: "SCH020",
    licenseNumber: "SCH020",
    name: "Minority Morarji Desai Residential School, T Narasipura",
    district: "Mysuru"
  }
];

const seedSchools = async () => {
  try {
    await connectDB();
    
    // Clear existing schools
    await School.deleteMany({});
    console.log("Cleared existing schools");
    
    // Insert new schools
    await School.insertMany(schools);
    console.log("Schools seeded successfully!");
    
    process.exit(0);
  } catch (error) {
    console.error("Error seeding schools:", error);
    process.exit(1);
  }
};

seedSchools();