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
  },
  // Bagalkote
  {
    schoolId: "SCH021",
    licenseNumber: "EB0417",
    name: "Minority Morarji Desai Girls Residential PU College- Navanagar Bagalkote Bagalkote-587103",
    district: "Bagalkote"
  },
  {
    schoolId: "SCH022",
    licenseNumber: "EB0445",
    name: "Dr.A.P.J Abdul Kalam Residential School - Navanagar Bagalkote Bagalkote-587103",
    district: "Bagalkote"
  },
  {
    schoolId: "SCH023",
    licenseNumber: "EB0453",
    name: "Minority Morarji Desai Residential School (Integrated)- Terdal Rabakavi-Banahatti Bagalkote-587315",
    district: "Bagalkote"
  },
  {
    schoolId: "SCH024",
    licenseNumber: "EB0454",
    name: "Minority Morarji Desai Residential School (Integrated)- Hungund Hunugund Bagalkote-587202",
    district: "Bagalkote"
  },
  {
    schoolId: "SCH025",
    licenseNumber: "EB0455",
    name: "Minority Morarji Desai Residential School (Integrated)- Bilagi Bilagi Bagalkote-587116",
    district: "Bagalkote"
  },
  {
    schoolId: "SCH026",
    licenseNumber: "EB0475",
    name: "Minority Morarji Desai Residential School (Integrated)- Navanagara Baglkote Bagalkote- 587103",
    district: "Bagalkote"
  },
  {
    schoolId: "SCH027",
    licenseNumber: "EB0476",
    name: "Minority Morarji Desai Residential School (Integrated)- Jamkhandi Bagalkote- 587301",
    district: "Bagalkote"
  },

  // Ramanagara
  {
    schoolId: "SCH028",
    licenseNumber: "BR0237",
    name: "Dr. A.P.J Abdul Kalam Residential College- Ramanagara",
    district: "Ramanagara"
  },

  // Belagavi
  {
    schoolId: "SCH029",
    licenseNumber: "DC0392",
    name: "Minority Morarji Desai Residential PU College- Chikodi Chikkodi Belagavi-591247",
    district: "Belagavi"
  },
  {
    schoolId: "SCH030",
    licenseNumber: "DC0417",
    name: "Minority Morarji Desai Residential School (Integrated)- Mudalgi Mudalagi Belagavi-591312",
    district: "Belagavi"
  },
  {
    schoolId: "SCH031",
    licenseNumber: "DD0412",
    name: "Minority Morarji Desai Residential School (Integrated)- Ramthirtangara Belagavi Belagavi-590016",
    district: "Belagavi"
  },
  {
    schoolId: "SCH032",
    licenseNumber: "DD0413",
    name: "Dr.A.P.J Abdul Kalam Residential School (Integrated)- Hulikatte Kittur Belagavi-591112",
    district: "Belagavi"
  },
  {
    schoolId: "SCH033",
    licenseNumber: "DC0445",
    name: "Minority Morarji Desai Residential School (Integrated)- Chikkodi Belagavi-591247",
    district: "Belagavi"
  },
  {
    schoolId: "SCH034",
    licenseNumber: "DC0446",
    name: "Minority Morarji Desai Residential School (Integrated)- Ainapur Kagawad Belagavi- 591303",
    district: "Belagavi"
  },
  {
    schoolId: "SCH035",
    licenseNumber: "DD0425",
    name: "Minority Morarji Desai Residential School (Integrated)- Ramadurga Belagavi- 591130",
    district: "Belagavi"
  },

  // Bellary
  {
    schoolId: "SCH036",
    licenseNumber: "CC0192",
    name: "Dr. A.P.J Abdul Kalam Residential College- Allipuru Bellary Bellary-583104",
    district: "Bellary"
  },
  {
    schoolId: "SCH037",
    licenseNumber: "CC0448",
    name: "Minority Morarji Desai Residential School (Integrated)- Kampli Bellary- 583132",
    district: "Bellary"
  },
  {
    schoolId: "SCH038",
    licenseNumber: "CC0449",
    name: "Minority Morarji Desai Residential School (Integrated)- Sandur Bellary- 583123",
    district: "Bellary"
  },
  {
    schoolId: "SCH039",
    licenseNumber: "CC0450",
    name: "Dr. A.P.J Abdul Kalam Residential College- Bellary",
    district: "Bellary"
  },

  // Bangalore Rural
  {
    schoolId: "SCH040",
    licenseNumber: "BB0233",
    name: "Dr.A.P.J Abdul Kalam Residential School - Gidappanahalli Hosakote Bangalore Rural-562129",
    district: "Bangalore Rural"
  },
  {
    schoolId: "SCH041",
    licenseNumber: "BB0234",
    name: "Minority Morarji Desai Residential School (Integrated)- Devanayakanahalli Devanahalli Bangalore Rural-562129",
    district: "Bangalore Rural"
  },

  // Bidar
  {
    schoolId: "SCH042",
    licenseNumber: "FF0164",
    name: "Minority Morarji Desai Residential PU College - Kapalapoor Bidar Bidar-585401",
    district: "Bidar"
  },
  {
    schoolId: "SCH043",
    licenseNumber: "FF0245",
    name: "Dr.A.P.J Abdul Kalam Residential School- Kaplapur Bidar Bidar-585402",
    district: "Bidar"
  },
  {
    schoolId: "SCH044",
    licenseNumber: "FF0251",
    name: "Minority Morarji Desai Residential School (Integrated)- Bombalagi Humnabad Bidar-585227",
    district: "Bidar"
  },
  {
    schoolId: "SCH045",
    licenseNumber: "FF0270",
    name: "Minority Morarji Desai Residential School (Integrated)- Humnabad Bidar- 585330",
    district: "Bidar"
  },

  // Chamarajanagar
  {
    schoolId: "SCH046",
    licenseNumber: "NC0382",
    name: "Dr.A.P.J Abdul Kalam Residential School - Gundlupete Gundlupete Chamarajanagar-571111",
    district: "Chamarajanagar"
  },

  // Chikkamagaluru
  {
    schoolId: "SCH047",
    licenseNumber: "HH0117",
    name: "Dr.A.P.J Abdul Kalam Residential College- Tegur Chikamagaluru Chikkamagaluru-577133",
    district: "Chikkamagaluru"
  },
  {
    schoolId: "SCH048",
    licenseNumber: "HH0118",
    name: "Minority Morarji Desai Residential School (Integrated)- Kadur Kaduru Chikkamagaluru-577548",
    district: "Chikkamagaluru"
  },

  // Chikkaballapura
  {
    schoolId: "SCH049",
    licenseNumber: "MC0255",
    name: "Dr.A.P.J Abdul Kalam Residential College- Kaiwara Chintamani Chikkaballapura-563128",
    district: "Chikkaballapura"
  },
  {
    schoolId: "SCH050",
    licenseNumber: "MC0276",
    name: "Minority Morarji Desai Residential School (Integrated)- Peresandra Chikkaballapura Chikkaballapura-562104",
    district: "Chikkaballapura"
  },
  {
    schoolId: "SCH051",
    licenseNumber: "MC0289",
    name: "Dr. A.P.J Abdul Kalam Residential College- Chintamani Chikkaballapur",
    district: "Chikkaballapura"
  },

  // Chitradurga
  {
    schoolId: "SCH052",
    licenseNumber: "GG0405",
    name: "Minority Morarji Desai Residential PU Colleg Kunchiganahal Chitradurga Chitradurga-577524",
    district: "Chitradurga"
  },
  {
    schoolId: "SCH053",
    licenseNumber: "GG0426",
    name: "Minority Morarji Desai Residential School (Integrated)- Devarakotta Hiriyuru Chitradurga-577546",
    district: "Chitradurga"
  },
  {
    schoolId: "SCH054",
    licenseNumber: "GG0427",
    name: "Dr.A.P.J Abdul Kalam Residential School (Integrated)- Medehalli Chitradurga Chitradurga-577502",
    district: "Chitradurga"
  },

  // Dakshina Kannada
  {
    schoolId: "SCH055",
    licenseNumber: "SS0274",
    name: "Dr.A.P.J Abdul Kalam Residential Colleg-Deralakatte Mangalore Dakshina Kannada-574199",
    district: "Dakshina Kannada"
  },
  {
    schoolId: "SCH056",
    licenseNumber: "SS0390",
    name: "Minority Morarji Desai Girls Residential Pu College- Ullal Dakshina Kannada- 560110",
    district: "Dakshina Kannada"
  },
  {
    schoolId: "SCH057",
    licenseNumber: "SS0393",
    name: "Dr. A.P.J Abdul Kalam Residential College- Dakshina Kannada",
    district: "Dakshina Kannada"
  },

  // Davanagere
  {
    schoolId: "SCH058",
    licenseNumber: "GD0438",
    name: "Dr.A.P.J Abdul Kalam Residential School- Kondajji Harihara Davanagere-577589",
    district: "Davanagere"
  },
  {
    schoolId: "SCH059",
    licenseNumber: "GD0439",
    name: "Minority Morarji Desai Residential School (Integrated)- Kerebilachi Channagiri Davanagere-577218",
    district: "Davanagere"
  },
  {
    schoolId: "SCH060",
    licenseNumber: "GD0440",
    name: "Minority Morarji Desai Residential School (Integrated)- Davanagere Town -577223",
    district: "Davanagere"
  },
  {
    schoolId: "SCH061",
    licenseNumber: "GD0452",
    name: "Minority Morarji Desai Residential School (Integrated)- Kondanayakanahalli Honnalli Davangere- 577223",
    district: "Davanagere"
  },

  // Dharwad
  {
    schoolId: "SCH062",
    licenseNumber: "JJ0501",
    name: "Dr.A.P.J Abdul Kalam Residential School- Anchatageri-1 Hubli Dharwad-580024",
    district: "Dharwad"
  },
  {
    schoolId: "SCH063",
    licenseNumber: "JJ0502",
    name: "Minority Morarji Desai Residential School (Integrated)- Dharwad Rural Hubli Dharwad-580011",
    district: "Dharwad"
  },
  {
    schoolId: "SCH064",
    licenseNumber: "JJ0522",
    name: "Minority Morarji Desai Residential School (Integrated)- Anchategere-02 Hubbali Dharward- 580024",
    district: "Dharwad"
  },
  {
    schoolId: "SCH065",
    licenseNumber: "JJ0523",
    name: "Minority Morarji Desai Residential School (Integrated)- Dharward Dharward- 580028",
    district: "Dharwad"
  },

  // Gadag
  {
    schoolId: "SCH066",
    licenseNumber: "JG0485",
    name: "Dr.A.P.J Abdul Kalam Residential School- Mallasamudra Gadag Gadag-582102",
    district: "Gadag"
  },
  {
    schoolId: "SCH067",
    licenseNumber: "JG0486",
    name: "Minority Morarji Desai Residential School (Integrated)- Mundargi Mundaragi Gadag-582118",
    district: "Gadag"
  },
  {
    schoolId: "SCH068",
    licenseNumber: "JG0495",
    name: "Minority Morarji Desai Residential School (Integrated)- Gadag Gadag- 582103",
    district: "Gadag"
  },

  // Hassan
  {
    schoolId: "SCH069",
    licenseNumber: "LL0210",
    name: "Minority Morarji Desai Residential PU College- Channarayapattna Channarayapattna Hassan-573116",
    district: "Hassan"
  },
  {
    schoolId: "SCH070",
    licenseNumber: "LL0237",
    name: "Minority Morarji Desai Residential School (Integrated)- Arsikere Arsikere Hassan-573103",
    district: "Hassan"
  },
  {
    schoolId: "SCH071",
    licenseNumber: "LL0238",
    name: "Minority Morarji Desai Residential School (Integrated)-Holenarasipura Holenarasipura Hassan-573211",
    district: "Hassan"
  },
  {
    schoolId: "SCH072",
    licenseNumber: "LL0254",
    name: "Dr. A.P.J Abdul Kalam Residential College- Hassan",
    district: "Hassan"
  },

  // Haveri
  {
    schoolId: "SCH073",
    licenseNumber: "JH0475",
    name: "Minority Morarji Desai Residential PU College- Hanagal Hanagal Haveri-581102",
    district: "Haveri"
  },
  {
    schoolId: "SCH074",
    licenseNumber: "JH0476",
    name: "Minority Morarji Desai Residential PU College- Karjagi Haveri Haveri-581110",
    district: "Haveri"
  },
  {
    schoolId: "SCH075",
    licenseNumber: "JH0498",
    name: "Dr.A.P.J Abdul Kalam Residential School-Haveri Haveri-581213",
    district: "Haveri"
  },
  {
    schoolId: "SCH076",
    licenseNumber: "JH0499",
    name: "Minority Morarji Desai Residential School (Integrated)- Bhooveerapur Haveri Haveri-581110",
    district: "Haveri"
  },
  {
    schoolId: "SCH077",
    licenseNumber: "JH0500",
    name: "Minority Morarji Desai Residential School (Integrated)- Byatanahal Hanagal Haveri-581120",
    district: "Haveri"
  },
  {
    schoolId: "SCH078",
    licenseNumber: "JH0501",
    name: "Minority Morarji Desai Residential School (Integrated)- Ranebennur Ranebennur Haveri-581115",
    district: "Haveri"
  },
  {
    schoolId: "SCH079",
    licenseNumber: "JH0502",
    name: "Minority Morarji Desai Residential School (Integrated)-Byadagi Haveri-581106",
    district: "Haveri"
  },
  {
    schoolId: "SCH080",
    licenseNumber: "JH0503",
    name: "Minority Morarji Desai Residential School (Integrated) - Karjagi Haveri Haveri-581112",
    district: "Haveri"
  },

  // Kalaburagi
  {
    schoolId: "SCH081",
    licenseNumber: "KK0358",
    name: "Minority Morarji Desai Girls Residential Pu College- Savalgi Kalaburgi Kalaburgi-585102",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH082",
    licenseNumber: "KK0415",
    name: "Minority Morarji Desai Girls Residential Pu College-Dandoti Chittapur Kalaburgi-585211",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH083",
    licenseNumber: "KK0448",
    name: "Dr.A.P.J Abdul Kalam Residential School- MSK Mill Kalaburgi Kalaburgi Kalaburgi-585103",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH084",
    licenseNumber: "KK0452",
    name: "Minority Morarji Desai Residential School (Integrated)- Hagaraga Kalaburgi Kalaburgi-585104",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH085",
    licenseNumber: "KK0453",
    name: "Minority Morarji Desai Residential School (Integrated)- Sedam Kalaburgi-585222",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH086",
    licenseNumber: "KK0454",
    name: "Minority Morarji Desai Residential School (Integrated)- Chincholi Kalaburgi-585302",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH087",
    licenseNumber: "KK0455",
    name: "Minority Morarji Desai Residential School (Integrated)- Wadi Chittapur Kalaburgi-585225",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH088",
    licenseNumber: "KK0456",
    name: "Minority Morarji Desai Residential School (Integrated)- Aland Kalaburgi-585311",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH089",
    licenseNumber: "KK0457",
    name: "Minority Morarji Desai Residential School (Integrated)- Yalavara Jewargi Kalaburgi-585310",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH090",
    licenseNumber: "KK0458",
    name: "Minority Morarji Desai Residential School (Integrated)-Afzalapura Kalaburgi-585301",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH091",
    licenseNumber: "KK0491",
    name: "Minority Morarji Desai Residential School (Integrated)- Dandoti Chittapur Kalaburagi- 585211",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH092",
    licenseNumber: "KK0492",
    name: "Minority Morarji Desai Residential School (Integrated)- Jewargi Kalaburagi- 585310",
    district: "Kalaburagi"
  },
  {
    schoolId: "SCH093",
    licenseNumber: "KK0493",
    name: "Minority Morarji Desai Residential School (Integrated)- Kalaburagi Kalaburagi- 585104",
    district: "Kalaburagi"
  },

  // Kodagu
  {
    schoolId: "SCH094",
    licenseNumber: "VV0080",
    name: "Dr.A.P.J Abdul Kalam Residential School- Kodlipete Somavarapete Kodagu-571231",
    district: "Kodagu"
  },

  // Kolar
  {
    schoolId: "SCH095",
    licenseNumber: "MM0280",
    name: "Dr.A.P.J Abdul Kalam Residential School-Kolar-563102",
    district: "Kolar"
  },
  {
    schoolId: "SCH096",
    licenseNumber: "MM0281",
    name: "Minority Morarji Desai Residential School (Integrated)- Mulbagilu Kolar-563132",
    district: "Kolar"
  },

  // Koppal
  {
    schoolId: "SCH097",
    licenseNumber: "RK0247",
    name: "Minority Morarji Desai Residential Girls PU College Hiresindogi-5853238",
    district: "Koppal"
  },
  {
    schoolId: "SCH098",
    licenseNumber: "RK0282",
    name: "Minority Morarji Desai Residential PU College-Kukanoor Koppal-583232",
    district: "Koppal"
  },
  {
    schoolId: "SCH099",
    licenseNumber: "RK0284",
    name: "Minority Morarji Desai Residential PU College- Hirebenakal Gangavathi Koppal-583235",
    district: "Koppal"
  },
  {
    schoolId: "SCH100",
    licenseNumber: "RK0301",
    name: "Dr.A.P.J Abdul Kalam Residential School-Lingadalli Ginigera Post-583228",
    district: "Koppal"
  },
  {
    schoolId: "SCH101",
    licenseNumber: "RK0306",
    name: "Minority Morarji Desai Residential School (Integrated)- Kukanoor Koppal-583232",
    district: "Koppal"
  },
  {
    schoolId: "SCH102",
    licenseNumber: "RK0307",
    name: "Minority Morarji Desai Residential School (Integrated)- Talkal Kukanoor Koppal-583238",
    district: "Koppal"
  },
  {
    schoolId: "SCH103",
    licenseNumber: "RK0308",
    name: "Minority Morarji Desai Residential School (Integrated)- Tanakanakal Koppal-583237",
    district: "Koppal"
  },
  {
    schoolId: "SCH104",
    licenseNumber: "RK0309",
    name: "Minority Morarji Desai Residential School (Integrated)- Kuduremothi Kukanoor Koppal-583287",
    district: "Koppal"
  },
  {
    schoolId: "SCH105",
    licenseNumber: "RK0310",
    name: "Minority Morarji Desai Residential School (Integrated)- Hirebenakal-1 Gangavathi Koppal-583235",
    district: "Koppal"
  },
  {
    schoolId: "SCH106",
    licenseNumber: "RK0311",
    name: "Minority Morarji Desai Residential School (Integrated)- Hirebenakal-2 Gangavathi Koppal-583235",
    district: "Koppal"
  },
  {
    schoolId: "SCH107",
    licenseNumber: "RK0332",
    name: "Minority Morarji Desai Residential School (Integrated)- Khustagi Koppal- 583277",
    district: "Koppal"
  },

  // Mandya
  {
    schoolId: "SCH108",
    licenseNumber: "PP0190",
    name: "Dr.A.P.J Abdul Kalam Residential School- K.R.Pete Mandya-571426",
    district: "Mandya"
  },
  {
    schoolId: "SCH109",
    licenseNumber: "PP0194",
    name: "Govt.Muslim Residential School (Integrated)-Srirangapattana Mandya-571438",
    district: "Mandya"
  },

  // Mysuru
  {
    schoolId: "SCH110",
    licenseNumber: "NN0364",
    name: "Dr.A.P.J Abdul Kalam Residential College- Doddakanya Mysore Mysore-571311",
    district: "Mysuru"
  },
  {
    schoolId: "SCH111",
    licenseNumber: "NN0398",
    name: "Minority Morarji Desai Residential School (Integrated) -Periyapattana Mysore-571102",
    district: "Mysuru"
  },
  {
    schoolId: "SCH112",
    licenseNumber: "NN0429",
    name: "Dr. A.P.J Abdul Kalam Residential College- Mysuru",
    district: "Mysuru"
  },

  // Raichur
  {
    schoolId: "SCH113",
    licenseNumber: "RR0281",
    name: "Minority Morarji Desai Residential PU College- Chandrabamd Bolamandoddi Raichur-584103",
    district: "Raichur"
  },
  {
    schoolId: "SCH114",
    licenseNumber: "RR0305",
    name: "Dr.A.P.J Abdul Kalam Residential School- Yermarus Raichur-584134",
    district: "Raichur"
  },
  {
    schoolId: "SCH115",
    licenseNumber: "RR0310",
    name: "Minority Morarji Desai Residential School (Integrated)- Eramares Raichur-584134",
    district: "Raichur"
  },
  {
    schoolId: "SCH116",
    licenseNumber: "RR0311",
    name: "Minority Morarji Desai Residential School (Integrated)- Gillesugur Raichur-584101",
    district: "Raichur"
  },
  {
    schoolId: "SCH117",
    licenseNumber: "RR0312",
    name: "Minority Morarji Desai Residential School (Integrated)- Bolamanadoddi Raichur-584103",
    district: "Raichur"
  },
  {
    schoolId: "SCH118",
    licenseNumber: "RR0313",
    name: "Minority Morarji Desai Residential School (Integrated)- Sindhanuru Raichur-584128",
    district: "Raichur"
  },
  {
    schoolId: "SCH119",
    licenseNumber: "RR0314",
    name: "Minority Morarji Desai Residential School (Integrated)-Manvi Raichur-584123",
    district: "Raichur"
  },
  {
    schoolId: "SCH120",
    licenseNumber: "RR0315",
    name: "Minority Morarji Desai Residential School (Integrated)- Lingasuguru Raichur-584122",
    district: "Raichur"
  },

  // Ramanagara (continued)
  {
    schoolId: "SCH121",
    licenseNumber: "BR0146",
    name: "Dr.A.P.J Abdul Kalam Residential College- PSV Nagar Ramanagar Ramanagara-562159",
    district: "Ramanagara"
  },
  {
    schoolId: "SCH122",
    licenseNumber: "BR0222",
    name: "Minority Morarji Desai Residential School (Integrated)- Yallapura Magadi Ramanagara-562131",
    district: "Ramanagara"
  },
  {
    schoolId: "SCH123",
    licenseNumber: "BR0223",
    name: "Minority Morarji Desai Residential School (Integrated)- Channapattna Ramanagara-562108",
    district: "Ramanagara"
  },

  // Shimoga
  {
    schoolId: "SCH124",
    licenseNumber: "TT0180",
    name: "Dr.A.P.J Abdul Kalam Residential College- Melinahanaswadi Shimoga Shimoga-577216",
    district: "Shimoga"
  },
  {
    schoolId: "SCH125",
    licenseNumber: "TT0193",
    name: "Minority Morarji Desai Residential School (Integrated)- Bhadravathi Shimoga-577301",
    district: "Shimoga"
  },
  {
    schoolId: "SCH126",
    licenseNumber: "TT0194",
    name: "Minority Morarji Desai Residential School (Integrated)- Shiralakoppa Shimoga-577428",
    district: "Shimoga"
  },
  {
    schoolId: "SCH127",
    licenseNumber: "TT0207",
    name: "Dr. A.P.J Abdul Kalam Residential College- Shimoga",
    district: "Shimoga"
  },

  // Tumakuru
  {
    schoolId: "SCH128",
    licenseNumber: "UU0318",
    name: "Dr.A.P.J Abdul Kalam Residential College- Sira Sira Tumkur-572137",
    district: "Tumakuru"
  },
  {
    schoolId: "SCH129",
    licenseNumber: "UU0345",
    name: "Minority Morarji Desai Residential School (Integrated)- Shravandanahalli Madhugiri Tumkur-572127",
    district: "Tumakuru"
  },
  {
    schoolId: "SCH130",
    licenseNumber: "UU0346",
    name: "Minority Morarji Desai Residential School (Integrated)- Hosakere Karenahalli Madhugiri Tumkur-572132",
    district: "Tumakuru"
  },
  {
    schoolId: "SCH131",
    licenseNumber: "UU0347",
    name: "Minority Morarji Desai Residential School (Integrated)- Tiptur Tumkur-572201",
    district: "Tumakuru"
  },
  {
    schoolId: "SCH132",
    licenseNumber: "UU0348",
    name: "Minority Morarji Desai Residential School (Integrated)-Kunigal Tumkur-572111",
    district: "Tumakuru"
  },
  {
    schoolId: "SCH133",
    licenseNumber: "UU0363",
    name: "Dr. A.P.J Abdul Kalam Residential College- Tumkuru",
    district: "Tumakuru"
  },

  // Uttara Kannada
  {
    schoolId: "SCH134",
    licenseNumber: "QQ0128",
    name: "Dr.A.P.J Abdul Kalam Residential School- Ambewadi Dandeli Uttara Kannada-581325",
    district: "Uttara Kannada"
  },

  // Vijayanagara
  {
    schoolId: "SCH135",
    licenseNumber: "CC0414",
    name: "Dr.A.P.J Abdul Kalam Residential School- Hosapete Vijayanagara-583201",
    district: "Vijayanagara"
  },
  {
    schoolId: "SCH136",
    licenseNumber: "CC0416",
    name: "Minority Morarji Desai Residential School (Integrated)- Tayakanahalli Kudalagi VIJAYANAGARA-583218",
    district: "Vijayanagara"
  },
  {
    schoolId: "SCH137",
    licenseNumber: "CC0417",
    name: "Minority Morarji Desai Residential School (Integrated)- Harappanahalli Vijayanagara-583131",
    district: "Vijayanagara"
  },

  // Vijayapura
  {
    schoolId: "SCH138",
    licenseNumber: "EE0418",
    name: "Dr.A.P.J Abdul Kalam Residential College- Arakeri Tikota Vijayapura-586104",
    district: "Vijayapura"
  },
  {
    schoolId: "SCH139",
    licenseNumber: "EE0469",
    name: "Minority Morarji Desai Residential School (Integrated)-Sindagi Vijayapura-586128",
    district: "Vijayapura"
  },
  {
    schoolId: "SCH140",
    licenseNumber: "EE0470",
    name: "Minority Morarji Desai Residential School (Integrated)- Inachgal Muddebihal-1 Muddebihal Vijayapura-586212",
    district: "Vijayapura"
  },
  {
    schoolId: "SCH141",
    licenseNumber: "EE0471",
    name: "Minority Morarji Desai Residential School (Integrated)- Chadachana Vijayapura-586205",
    district: "Vijayapura"
  },
  {
    schoolId: "SCH142",
    licenseNumber: "EE0472",
    name: "Minority Morarji Desai Residential School (Integrated)-Indi Vijayapura-586209",
    district: "Vijayapura"
  },
  {
    schoolId: "SCH143",
    licenseNumber: "EE0473",
    name: "Govt. Muslim Residential School (Integrated)- Afzalpur Takke Vijayapura-586101",
    district: "Vijayapura"
  },
  {
    schoolId: "SCH144",
    licenseNumber: "EE0474",
    name: "Minority Morarji Desai Residential School (Integrated)- Muddebihal-2 Muddebihal Vijayapura-586212",
    district: "Vijayapura"
  },
  {
    schoolId: "SCH145",
    licenseNumber: "EE0507",
    name: "Dr. A.P.J Abdul Kalam Residential College- Arekere Vijayapura",
    district: "Vijayapura"
  },

  // Yadgir
  {
    schoolId: "SCH146",
    licenseNumber: "KY0427",
    name: "Dr.A.P.J Abdul Kalam Residential School- Balched Yadgir Yadgir-585221",
    district: "Yadgir"
  },
  {
    schoolId: "SCH147",
    licenseNumber: "KY0436",
    name: "Minority Morarji Desai Residential School (Integrated)- Shahpur Yadgir Yadgir-585223",
    district: "Yadgir"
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