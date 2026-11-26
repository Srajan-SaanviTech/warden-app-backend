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
            {
                name: "Mahammadnayeem Garag",
                phone: "8951669687",
                password: "Maham4mg21",
                role: "warden",
                schoolId: "SCH021"
            },
            {
                name: "Mahammadnayeem Garag",
                phone: "7760071723",
                password: "Maham7mg22",
                role: "warden",
                schoolId: "SCH022"
            },
            {
                name: "Veereshanaik",
                phone: "8722722001",
                password: "Veere8vn23",
                role: "warden",
                schoolId: "SCH023"
            },
            {
                name: "Rajeshwari Kate",
                phone: "9900720896",
                password: "Rajes9rk24",
                role: "warden",
                schoolId: "SCH024"
            },
            {
                name: "Y.A Jaratargar",
                phone: "9740305531",
                password: "Jarat5ya25",
                role: "warden",
                schoolId: "SCH025"
            },
            {
                name: "Rashmi Gurav",
                phone: "8105114947",
                password: "Rashm3rg26",
                role: "warden",
                schoolId: "SCH026"
            },
            {
                name: "Shobha",
                phone: "7353279135",
                password: "Shobh6sh27",
                role: "warden",
                schoolId: "SCH027"
            },
            {
                name: "Shri Irayya Hiremath",
                phone: "9480203432",
                password: "Irayy2ih28",
                role: "warden",
                schoolId: "SCH028"
            },
            {
                name: "Govind Kallimani",
                phone: "7411226806",
                password: "Govin9gk29",
                role: "warden",
                schoolId: "SCH029"
            },
            {
                name: "Arunkumar Bandrakalli",
                phone: "9620294264",
                password: "Arunk4ab30",
                role: "warden",
                schoolId: "SCH030"
            },
            {
                name: "Sumera Anjum",
                phone: "7406629908",
                password: "Sumer8sa31",
                role: "warden",
                schoolId: "SCH031"
            },
            {
                name: "LATA",
                phone: "9342655073",
                password: "Lataa3lt32",
                role: "warden",
                schoolId: "SCH032"
            },
            {
                name: "Prashant Pujari",
                phone: "9844849238",
                password: "Prash5pp33",
                role: "warden",
                schoolId: "SCH033"
            },
            {
                name: "BASAPPA BARKI",
                phone: "8296224802",
                password: "Basap7bb34",
                role: "warden",
                schoolId: "SCH034"
            },
            {
                name: "Nagayya",
                phone: "7349008289",
                password: "Nagay2ng35",
                role: "warden",
                schoolId: "SCH035"
            },
            {
                name: "Basavaraj",
                phone: "7353346069",
                password: "Basav9bs36",
                role: "warden",
                schoolId: "SCH036"
            },
            {
                name: "Veeresh",
                phone: "9480933730",
                password: "Veere3vr37",
                role: "warden",
                schoolId: "SCH037"
            },
            {
                name: "Mukappa",
                phone: "9844040035",
                password: "Mukap6mk38",
                role: "warden",
                schoolId: "SCH038"
            },
            {
                name: "Shashikala R",
                phone: "9632933397",
                password: "Shash4sr39",
                role: "warden",
                schoolId: "SCH039"
            },
            {
                name: "Murali G",
                phone: "9535960699",
                password: "Mural8mg40",
                role: "warden",
                schoolId: "SCH040"
            },
            {
                name: "Santosh Kumar",
                phone: "9448579310",
                password: "Santo5sk41",
                role: "warden",
                schoolId: "SCH041"
            },
            {
                name: "Anand Vijaykumar",
                phone: "9663444521",
                password: "Anand2av42",
                role: "warden",
                schoolId: "SCH042"
            },
            {
                name: "Sabareddy",
                phone: "9742108109",
                password: "Sabar7sb43",
                role: "warden",
                schoolId: "SCH043"
            },
            {
                name: "Ambika",
                phone: "9886238765",
                password: "Ambik9am44",
                role: "warden",
                schoolId: "SCH044"
            },
            {
                name: "Shilpa K M",
                phone: "8722858779",
                password: "Shilp3km45",
                role: "warden",
                schoolId: "SCH045"
            },
            {
                name: "Santhosha J",
                phone: "8197745528",
                password: "Santh6sj46",
                role: "warden",
                schoolId: "SCH046"
            },
            {
                name: "Manjula.E",
                phone: "9036958376",
                password: "Manju4me47",
                role: "warden",
                schoolId: "SCH047"
            },
            {
                name: "Manjunatha S A",
                phone: "8970089688",
                password: "Manju8sa48",
                role: "warden",
                schoolId: "SCH048"
            },
            {
                name: "Bhagyamma B N",
                phone: "9686200416",
                password: "Bhagy2bn49",
                role: "warden",
                schoolId: "SCH049"
            },
            {
                name: "ARUNAPALLAVI",
                phone: "9019440484",
                password: "Aruna7ap50",
                role: "warden",
                schoolId: "SCH050"
            },
            {
                name: "Lingaraju B",
                phone: "8748955446",
                password: "Linga5lb51",
                role: "warden",
                schoolId: "SCH051"
            },
            {
                name: "Chandramma G N",
                phone: "9980746142",
                password: "Chand9gn52",
                role: "warden",
                schoolId: "SCH052"
            },
            {
                name: "Basavaraju B C",
                phone: "9845282531",
                password: "Basav3bc53",
                role: "warden",
                schoolId: "SCH053"
            },
            {
                name: "Virupakshappa T",
                phone: "7829892702",
                password: "Virup6vt54",
                role: "warden",
                schoolId: "SCH054"
            },
            {
                name: "Mahabaleshwar Naik",
                phone: "9449080150",
                password: "Mahab8mn55",
                role: "warden",
                schoolId: "SCH055"
            },
            {
                name: "Ramesha K H",
                phone: "9164583470",
                password: "Rames4kh56",
                role: "warden",
                schoolId: "SCH056"
            },
            {
                name: "Ramaswamy K",
                phone: "9008815296",
                password: "Ramas7rk57",
                role: "warden",
                schoolId: "SCH057"
            },
            {
                name: "Asma Parveen",
                phone: "9916828601",
                password: "Asmaa2ap58",
                role: "warden",
                schoolId: "SCH058"
            },
            {
                name: "Arun S.R",
                phone: "8762160855",
                password: "Aruns5sr59",
                role: "warden",
                schoolId: "SCH059"
            },
            {
                name: "Vishwanath Hulasadar",
                phone: "8095923300",
                password: "Vishw9vh60",
                role: "warden",
                schoolId: "SCH060"
            },
            {
                name: "Sushma M P",
                phone: "7337768683",
                password: "Sushm3mp61",
                role: "warden",
                schoolId: "SCH061"
            },
            {
                name: "Pavitra Goudar",
                phone: "6361022690",
                password: "Pavit6pg62",
                role: "warden",
                schoolId: "SCH062"
            },
            {
                name: "Anand Dodur",
                phone: "7019248954",
                password: "Anand8ad63",
                role: "warden",
                schoolId: "SCH063"
            },
            {
                name: "Manjula S Arikatti",
                phone: "8861332782",
                password: "Manju4ma64",
                role: "warden",
                schoolId: "SCH064"
            },
            {
                name: "Kashinatha K",
                phone: "8722390388",
                password: "Kashi7kk65",
                role: "warden",
                schoolId: "SCH065"
            },
            {
                name: "Sunitha H S",
                phone: "7353600407",
                password: "Sunit2hs66",
                role: "warden",
                schoolId: "SCH066"
            },
            {
                name: "Raajanna",
                phone: "9449412395",
                password: "Raaja5rj67",
                role: "warden",
                schoolId: "SCH067"
            },
            {
                name: "Mahesha M K",
                phone: "7676473767",
                password: "Mahes9mk68",
                role: "warden",
                schoolId: "SCH068"
            },
            {
                name: "Bharathi K",
                phone: "8762619204",
                password: "Bhara3bk69",
                role: "warden",
                schoolId: "SCH069"
            },
            {
                name: "Sanavulla A S",
                phone: "8139990849",
                password: "Sanav6as70",
                role: "warden",
                schoolId: "SCH070"
            },
            {
                name: "Somanatha",
                phone: "6363962274",
                password: "Soman8sm71",
                role: "warden",
                schoolId: "SCH071"
            },
            {
                name: "Santhosh Kumar S K",
                phone: "9164912127",
                password: "Santh4sk72",
                role: "warden",
                schoolId: "SCH072"
            },
            {
                name: "Noorappa Naik",
                phone: "9845438930",
                password: "Noora7nn73",
                role: "warden",
                schoolId: "SCH073"
            },
            {
                name: "Sakhlain Ahamed",
                phone: "9902007865",
                password: "Sakhl2sa74",
                role: "warden",
                schoolId: "SCH074"
            },
            {
                name: "Nagappa Akkolli",
                phone: "9964211776",
                password: "Nagap5na75",
                role: "warden",
                schoolId: "SCH075"
            },
            {
                name: "Mallikarjun",
                phone: "9972149873",
                password: "Malli9mk76",
                role: "warden",
                schoolId: "SCH076"
            },
            {
                name: "Neelavva N Meti",
                phone: "7349642131",
                password: "Neela3nm77",
                role: "warden",
                schoolId: "SCH077"
            },
            {
                name: "Anand",
                phone: "8904750607",
                password: "Anand6an78",
                role: "warden",
                schoolId: "SCH078"
            },
            {
                name: "Vijayalaxmi Biradar",
                phone: "8951364026",
                password: "Vijay8vb79",
                role: "warden",
                schoolId: "SCH079"
            },
            {
                name: "Shivanand",
                phone: "9108206554",
                password: "Shiva4sv80",
                role: "warden",
                schoolId: "SCH080"
            },
            {
                name: "Pavitradevi",
                phone: "7090017545",
                password: "Pavit7pd81",
                role: "warden",
                schoolId: "SCH081"
            },
            {
                name: "Syed Hasan",
                phone: "8951793436",
                password: "Syedh2sh82",
                role: "warden",
                schoolId: "SCH082"
            },
            {
                name: "Shashidhar V Sonakrkar",
                phone: "9611785834",
                password: "Shash5vs83",
                role: "warden",
                schoolId: "SCH083"
            },
            {
                name: "Chandrappa T R",
                phone: "9743765470",
                password: "Chand9tr84",
                role: "warden",
                schoolId: "SCH084"
            },
            {
                name: "Ramesh A Nandur",
                phone: "8971438568",
                password: "Rames3rn85",
                role: "warden",
                schoolId: "SCH085"
            },
            {
                name: "Khajappa",
                phone: "9035424447",
                password: "Khaja6kp86",
                role: "warden",
                schoolId: "SCH086"
            },
            {
                name: "Jagannath",
                phone: "9886497962",
                password: "Jagan8jg87",
                role: "warden",
                schoolId: "SCH087"
            },
            {
                name: "Guruswamy K",
                phone: "8151995272",
                password: "Gurus4gk88",
                role: "warden",
                schoolId: "SCH088"
            },
            {
                name: "Mahadeva K N",
                phone: "9686799165",
                password: "Mahad7kn89",
                role: "warden",
                schoolId: "SCH089"
            },
            {
                name: "Rajkumar",
                phone: "9900393001",
                password: "Rajku2rk90",
                role: "warden",
                schoolId: "SCH090"
            },
            {
                name: "Vijayakumar Goud",
                phone: "9986470630",
                password: "Vijay5vg91",
                role: "warden",
                schoolId: "SCH091"
            },
            {
                name: "Krishnamurthy",
                phone: "8105457095",
                password: "Krish9km92",
                role: "warden",
                schoolId: "SCH092"
            },
            {
                name: "Timmanna",
                phone: "7829899702",
                password: "Timma3tm93",
                role: "warden",
                schoolId: "SCH093"
            },
            {
                name: "Mr Dyamanna Gaddi",
                phone: "9019755641",
                password: "Dyama6dg94",
                role: "warden",
                schoolId: "SCH094"
            },
            {
                name: "Sharanappa Angadi",
                phone: "8497847789",
                password: "Shara8sa95",
                role: "warden",
                schoolId: "SCH095"
            },
            {
                name: "Kavita B",
                phone: "6361118478",
                password: "Kavit4kb96",
                role: "warden",
                schoolId: "SCH096"
            },
            {
                name: "Manjunath",
                phone: "9902690349",
                password: "Manju7mj97",
                role: "warden",
                schoolId: "SCH097"
            },
            {
                name: "Muttanna",
                phone: "9740702035",
                password: "Mutta2mt98",
                role: "warden",
                schoolId: "SCH098"
            },
            {
                name: "Rajeshwari",
                phone: "9663466605",
                password: "Rajes5rj99",
                role: "warden",
                schoolId: "SCH099"
            },
            {
                name: "Ramalingappa G M",
                phone: "8150924173",
                password: "Ramal9gm10",
                role: "warden",
                schoolId: "SCH100"
            },
            {
                name: "Ramanagouda Biradar",
                phone: "7795125860",
                password: "Raman3rb11",
                role: "warden",
                schoolId: "SCH101"
            },
            {
                name: "Channaiah",
                phone: "9964007841",
                password: "Chann6ch12",
                role: "warden",
                schoolId: "SCH102"
            },
            {
                name: "Balakrishna N K",
                phone: "9901031600",
                password: "Balak8nk13",
                role: "warden",
                schoolId: "SCH103"
            },
            {
                name: "Prakash B M",
                phone: "6363343373",
                password: "Praka4bm14",
                role: "warden",
                schoolId: "SCH104"
            },
            {
                name: "Kumari A",
                phone: "8197365501",
                password: "Kumar7ka15",
                role: "warden",
                schoolId: "SCH105"
            },
            {
                name: "Madhu Kumar P",
                phone: "9964346118",
                password: "Madhu2mp16",
                role: "warden",
                schoolId: "SCH106"
            },
            {
                name: "Shivagyanappa",
                phone: "9739041839",
                password: "Shiva5sg17",
                role: "warden",
                schoolId: "SCH107"
            },
            {
                name: "Ismayil Sab Nadaf",
                phone: "9902906266",
                password: "Ismay9sn18",
                role: "warden",
                schoolId: "SCH108"
            },
            {
                name: "Alichand",
                phone: "9901643176",
                password: "Alich3ac19",
                role: "warden",
                schoolId: "SCH109"
            },
            {
                name: "Hanumesh",
                phone: "9880958503",
                password: "Hanum6hm20",
                role: "warden",
                schoolId: "SCH110"
            },
            {
                name: "Naziya Begum",
                phone: "8660476921",
                password: "Naziy8nb21",
                role: "warden",
                schoolId: "SCH111"
            },
            {
                name: "Raghavendra",
                phone: "9019793221",
                password: "Ragha4rg22",
                role: "warden",
                schoolId: "SCH112"
            },
            {
                name: "Venkatesh",
                phone: "7411771075",
                password: "Venka7vk23",
                role: "warden",
                schoolId: "SCH113"
            },
            {
                name: "Parashuram",
                phone: "9901302904",
                password: "Paras2pr24",
                role: "warden",
                schoolId: "SCH114"
            },
            {
                name: "Geetha A S",
                phone: "8904846627",
                password: "Geeth5as25",
                role: "warden",
                schoolId: "SCH115"
            },
            {
                name: "Sowmyarani K",
                phone: "9741555441",
                password: "Sowmy9sk26",
                role: "warden",
                schoolId: "SCH116"
            },
            {
                name: "Rangahanumaiah N K",
                phone: "9945162034",
                password: "Ranga3nk27",
                role: "warden",
                schoolId: "SCH117"
            },
            {
                name: "Ravi U M",
                phone: "8971171672",
                password: "Raviu6um28",
                role: "warden",
                schoolId: "SCH118"
            },
            {
                name: "Bhaktha Prahlada K",
                phone: "9591237905",
                password: "Bhakt8bp29",
                role: "warden",
                schoolId: "SCH119"
            },
            {
                name: "Vijayakumar B K",
                phone: "9945821321",
                password: "Vijay4bk30",
                role: "warden",
                schoolId: "SCH120"
            },
            {
                name: "Thejaswini",
                phone: "9483623537",
                password: "Theja7tj31",
                role: "warden",
                schoolId: "SCH121"
            },
            {
                name: "Inamulla",
                phone: "8880005415",
                password: "Inamu2im32",
                role: "warden",
                schoolId: "SCH122"
            },
            {
                name: "Marulasiddeshwara R",
                phone: "9632052246",
                password: "Marul5mr33",
                role: "warden",
                schoolId: "SCH123"
            },
            {
                name: "Nagesh G N",
                phone: "9743239154",
                password: "Nages9gn34",
                role: "warden",
                schoolId: "SCH124"
            },
            {
                name: "Shivamurthy Bk",
                phone: "9972727173",
                password: "Shiva3bk35",
                role: "warden",
                schoolId: "SCH125"
            },
            {
                name: "Kantharaju. K",
                phone: "9008072602",
                password: "Kanth6kk36",
                role: "warden",
                schoolId: "SCH126"
            },
            {
                name: "Prashanth J",
                phone: "9620915496",
                password: "Prash8pj37",
                role: "warden",
                schoolId: "SCH127"
            },
            {
                name: "Manjula M T",
                phone: "8904153976",
                password: "Manju4mt38",
                role: "warden",
                schoolId: "SCH128"
            },
            {
                name: "Gouspeer H",
                phone: "9591439223",
                password: "Gousp7gh39",
                role: "warden",
                schoolId: "SCH129"
            },
            {
                name: "Chandrashekar H",
                phone: "9886512605",
                password: "Chand2ch40",
                role: "warden",
                schoolId: "SCH130"
            },
            {
                name: "Sanganna Alagur",
                phone: "9591612073",
                password: "Sanga5sa41",
                role: "warden",
                schoolId: "SCH131"
            },
            {
                name: "Siddappa",
                phone: "9980952960",
                password: "Sidda9sd42",
                role: "warden",
                schoolId: "SCH132"
            },
            {
                name: "Ramesh",
                phone: "9844493306",
                password: "Rames3rm43",
                role: "warden",
                schoolId: "SCH133"
            },
            {
                name: "Ravichandra Kambale",
                phone: "7892371709",
                password: "Ravic6rk44",
                role: "warden",
                schoolId: "SCH134"
            },
            {
                name: "Ravichandra Kamble",
                phone: "9632454670",
                password: "Ravic8rk45",
                role: "warden",
                schoolId: "SCH135"
            },
            {
                name: "Siddaram B Yenteth",
                phone: "9880103122",
                password: "Sidda4sy46",
                role: "warden",
                schoolId: "SCH136"
            },
            {
                name: "Khemu Rathod",
                phone: "7259179398",
                password: "Khemu7kr47",
                role: "warden",
                schoolId: "SCH137"
            },
            {
                name: "Mahesha R",
                phone: "9902844846",
                password: "Mahes2mr48",
                role: "warden",
                schoolId: "SCH138"
            },
            {
                name: "Jatteppa",
                phone: "9901720962",
                password: "Jatte5jp49",
                role: "warden",
                schoolId: "SCH139"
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
