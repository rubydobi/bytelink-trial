import { User, Project, Message, Task, Notification } from '../types';

// Initial Mock Data (Original 5 Users)
const MOCK_USERS: User[] = [
  {
    id: 'user_1',
    name: 'Alice Chen',
    email: 'alice@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    college: 'Stanford University',
    yearOfStudy: 'Junior',
    interests: ['Machine Learning', 'Web Dev'],
    skillsHave: ['React', 'Python', 'TensorFlow'],
    skillsWant: ['Rust', 'Go'],
    externalProfiles: { github: 'alicecodes' },
    signals: [
      { type: 'leetcode_solved', value: 150, label: 'LeetCode Solved', verified: true },
      { type: 'hackathons', value: 2, label: 'Hackathons Won', verified: true }
    ],
    hackathons: []
  },
  {
    id: 'user_2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    college: 'MIT',
    yearOfStudy: 'Senior',
    interests: ['Systems', 'Security'],
    skillsHave: ['C++', 'Rust', 'Linux'],
    skillsWant: ['React', 'Design'],
    externalProfiles: { github: 'bobbuilder' },
    signals: [
      { type: 'github_repos', value: 12, label: 'Public Repos', verified: true }
    ],
    hackathons: []
  },
  {
    id: 'user_3',
    name: 'Sarah Jenkins',
    email: 'sarah@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    college: 'UC Berkeley',
    yearOfStudy: 'Sophomore',
    interests: ['UI/UX', 'Frontend'],
    skillsHave: ['Figma', 'React', 'CSS', 'Tailwind'],
    skillsWant: ['Backend', 'Node.js'],
    externalProfiles: { linkedin: 'sarah-j' },
    signals: [
      { type: 'projects', value: 5, label: 'Design Projects', verified: true }
    ],
    hackathons: []
  },
  {
    id: 'user_4',
    name: 'David Kim',
    email: 'david@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    college: 'Carnegie Mellon',
    yearOfStudy: 'Graduate',
    interests: ['Data Science', 'AI'],
    skillsHave: ['Python', 'PyTorch', 'SQL', 'Pandas'],
    skillsWant: ['Cloud', 'AWS'],
    externalProfiles: { github: 'dkimai' },
    signals: [
      { type: 'github_repos', value: 24, label: 'Public Repos', verified: true },
      { type: 'hackathons', value: 1, label: 'Kaggle Medal', verified: true }
    ],
    hackathons: []
  },
  {
    id: 'user_5',
    name: 'Elena Rodriguez',
    email: 'elena@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    college: 'Georgia Tech',
    yearOfStudy: 'Junior',
    interests: ['Mobile Dev', 'IoT'],
    skillsHave: ['Flutter', 'Dart', 'Firebase'],
    skillsWant: ['Swift', 'Kotlin'],
    externalProfiles: { github: 'elenacodes' },
    signals: [],
    hackathons: []
  }
];

// Bulk Data Injection
const BULK_USERS: User[] = [
  {id:"user_101",name:"Aarav Sharma",email:"aarav.s@iitb.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav",college:"IIT Bombay",yearOfStudy:"Junior",interests:["AI","Fintech"],skillsHave:["Python","React"],skillsWant:["Rust","Go"],externalProfiles:{github:"https://github.com/aarav-dev",leetcode:"https://leetcode.com/aarav",linkedin:"https://linkedin.com/in/aarav-sharma"},signals:[{type:"leetcode_solved",value:250,label:"Solved",verified:true}],hackathons:[{eventName:"Smart India Hackathon",year:"2024",role:"Winner",verified:true}]},
  {id:"user_102",name:"Diya Patel",email:"diya.p@bits.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Diya",college:"BITS Pilani",yearOfStudy:"Senior",interests:["Systems","Cloud"],skillsHave:["C++","Docker"],skillsWant:["Kubernetes"],externalProfiles:{github:"https://github.com/diya-code",leetcode:"https://leetcode.com/diya",linkedin:"https://linkedin.com/in/diya-patel"},signals:[{type:"github_repos",value:32,label:"Repos",verified:true}],hackathons:[]},
  {id:"user_103",name:"Vivaan Rao",email:"vivaan.r@iiit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Vivaan",college:"IIIT Hyderabad",yearOfStudy:"Freshman",interests:["Web Dev","UI/UX"],skillsHave:["Figma","CSS"],skillsWant:["React","Node.js"],externalProfiles:{github:"https://github.com/vivaan-r",linkedin:"https://linkedin.com/in/vivaan-rao"},signals:[],hackathons:[]},
  {id:"user_104",name:"Aditya Verma",email:"aditya.v@iitd.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya",college:"IIT Delhi",yearOfStudy:"Sophomore",interests:["Blockchain","Web3"],skillsHave:["Solidity","JS"],skillsWant:["Rust","ZK-Rollups"],externalProfiles:{github:"https://github.com/aditya-v",leetcode:"https://leetcode.com/aditya",linkedin:"https://linkedin.com/in/aditya-verma"},signals:[{type:"leetcode_solved",value:120,label:"Solved",verified:true}],hackathons:[{eventName:"EthIndia",year:"2023",role:"Finalist",verified:true}]},
  {id:"user_105",name:"Ananya Iyer",email:"ananya.i@vit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",college:"VIT Vellore",yearOfStudy:"Junior",interests:["Data Science","ML"],skillsHave:["Python","Pandas"],skillsWant:["PyTorch","MLOps"],externalProfiles:{github:"https://github.com/ananya-ai",linkedin:"https://linkedin.com/in/ananya-iyer"},signals:[],hackathons:[{eventName:"HackCBS",year:"2024",role:"Participant",verified:true}]},
  {id:"user_106",name:"Vihaan Gupta",email:"vihaan.g@nit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Vihaan",college:"NIT Trichy",yearOfStudy:"Senior",interests:["DevOps","Cloud"],skillsHave:["AWS","Terraform"],skillsWant:["Go","Kubernetes"],externalProfiles:{github:"https://github.com/vihaan-ops",leetcode:"https://leetcode.com/vihaan",linkedin:"https://linkedin.com/in/vihaan-gupta"},signals:[{type:"leetcode_solved",value:410,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_107",name:"Saanvi Singh",email:"saanvi.s@srm.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Saanvi",college:"SRM University",yearOfStudy:"Sophomore",interests:["Mobile Dev","Flutter"],skillsHave:["Dart","Firebase"],skillsWant:["Swift","Kotlin"],externalProfiles:{github:"https://github.com/saanvi-s",linkedin:"https://linkedin.com/in/saanvi-singh"},signals:[{type:"github_repos",value:15,label:"Repos",verified:true}],hackathons:[]},
  {id:"user_108",name:"Rohan Malhotra",email:"rohan.m@manipal.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",college:"Manipal Institute of Tech",yearOfStudy:"Senior",interests:["Cybersecurity","Networks"],skillsHave:["Linux","Bash"],skillsWant:["Rust","Cryptography"],externalProfiles:{github:"https://github.com/rohan-sec",leetcode:"https://leetcode.com/rohan",linkedin:"https://linkedin.com/in/rohan-malhotra"},signals:[],hackathons:[{eventName:"InCTF",year:"2023",role:"Winner",verified:true}]},
  {id:"user_109",name:"Ishaan Reddy",email:"ishaan.r@iitm.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ishaan",college:"IIT Madras",yearOfStudy:"Junior",interests:["Robotics","AI"],skillsHave:["C++","ROS"],skillsWant:["Python","CV"],externalProfiles:{github:"https://github.com/ishaan-bot",linkedin:"https://linkedin.com/in/ishaan-reddy"},signals:[],hackathons:[]},
  {id:"user_110",name:"Kavya Nair",email:"kavya.n@anna.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya",college:"Anna University",yearOfStudy:"Freshman",interests:["Frontend","Design"],skillsHave:["HTML","CSS"],skillsWant:["React","Tailwind"],externalProfiles:{github:"https://github.com/kavya-n",linkedin:"https://linkedin.com/in/kavya-nair"},signals:[],hackathons:[{eventName:"HackThisFall",year:"2024",role:"Participant",verified:true}]},
  {id:"user_111",name:"Arjun Mehta",email:"arjun.m@dtu.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",college:"DTU",yearOfStudy:"Senior",interests:["Backend","Scalability"],skillsHave:["Java","Spring"],skillsWant:["Go","Microservices"],externalProfiles:{github:"https://github.com/arjun-dev",leetcode:"https://leetcode.com/arjun",linkedin:"https://linkedin.com/in/arjun-mehta"},signals:[{type:"leetcode_solved",value:600,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_112",name:"Meera Joshi",email:"meera.j@thapar.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Meera",college:"Thapar Institute",yearOfStudy:"Sophomore",interests:["AI","NLP"],skillsHave:["Python","NLTK"],skillsWant:["HuggingFace","Transformers"],externalProfiles:{github:"https://github.com/meera-ai",leetcode:"https://leetcode.com/meera",linkedin:"https://linkedin.com/in/meera-joshi"},signals:[],hackathons:[]},
  {id:"user_113",name:"Reyansh Das",email:"reyansh.d@iitk.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Reyansh",college:"IIT Kanpur",yearOfStudy:"Junior",interests:["Competitive Coding","Algorithms"],skillsHave:["C++","STL"],skillsWant:["Python","DP"],externalProfiles:{github:"https://github.com/reyansh-cp",leetcode:"https://leetcode.com/reyansh",linkedin:"https://linkedin.com/in/reyansh-das"},signals:[{type:"codechef_rating",value:2100,label:"Rating",verified:true}],hackathons:[{eventName:"ICPC Regionals",year:"2023",role:"Finalist",verified:true}]},
  {id:"user_114",name:"Pari Saxena",email:"pari.s@amity.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Pari",college:"Amity University",yearOfStudy:"Freshman",interests:["Web Dev","Marketing"],skillsHave:["Canva","Wix"],skillsWant:["React","SEO"],externalProfiles:{github:"https://github.com/pari-web",linkedin:"https://linkedin.com/in/pari-saxena"},signals:[],hackathons:[]},
  {id:"user_115",name:"Ayan Choudhury",email:"ayan.c@jadavpur.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ayan",college:"Jadavpur University",yearOfStudy:"Senior",interests:["Systems","Embedded"],skillsHave:["C","Assembly"],skillsWant:["Rust","RTOS"],externalProfiles:{github:"https://github.com/ayan-sys",leetcode:"https://leetcode.com/ayan",linkedin:"https://linkedin.com/in/ayan-choudhury"},signals:[{type:"github_repos",value:50,label:"Repos",verified:true}],hackathons:[]},
  {id:"user_116",name:"Sneha Bhat",email:"sneha.b@iitkgp.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",college:"IIT Kharagpur",yearOfStudy:"Junior",interests:["Fintech","Blockchain"],skillsHave:["Python","Solidity"],skillsWant:["Go","DeFi"],externalProfiles:{github:"https://github.com/sneha-fin",linkedin:"https://linkedin.com/in/sneha-bhat"},signals:[],hackathons:[{eventName:"HackInOut",year:"2024",role:"Winner",verified:true}]},
  {id:"user_117",name:"Vikram Shah",email:"vikram.s@bits.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",college:"BITS Pilani",yearOfStudy:"Sophomore",interests:["Game Dev","VR"],skillsHave:["Unity","C#"],skillsWant:["Unreal","C++"],externalProfiles:{github:"https://github.com/vikram-game",linkedin:"https://linkedin.com/in/vikram-shah"},signals:[],hackathons:[]},
  {id:"user_118",name:"Nisha Agarwal",email:"nisha.a@nit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Nisha",college:"NIT Warangal",yearOfStudy:"Senior",interests:["Data Eng","Big Data"],skillsHave:["SQL","Spark"],skillsWant:["Scala","Kafka"],externalProfiles:{github:"https://github.com/nisha-data",leetcode:"https://leetcode.com/nisha",linkedin:"https://linkedin.com/in/nisha-agarwal"},signals:[{type:"leetcode_solved",value:300,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_119",name:"Rahul Mishra",email:"rahul.m@iiit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",college:"IIIT Delhi",yearOfStudy:"Junior",interests:["HCI","Frontend"],skillsHave:["React","D3.js"],skillsWant:["Three.js","WebGL"],externalProfiles:{github:"https://github.com/rahul-viz",linkedin:"https://linkedin.com/in/rahul-mishra"},signals:[],hackathons:[{eventName:"Smart India Hackathon",year:"2023",role:"Participant",verified:true}]},
  {id:"user_120",name:"Aadhya Jain",email:"aadhya.j@rvce.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Aadhya",college:"RVCE Bangalore",yearOfStudy:"Freshman",interests:["IoT","Hardware"],skillsHave:["Arduino","C"],skillsWant:["Raspberry Pi","Python"],externalProfiles:{github:"https://github.com/aadhya-iot",linkedin:"https://linkedin.com/in/aadhya-jain"},signals:[],hackathons:[]},
  {id:"user_121",name:"Krishna Yadav",email:"krishna.y@iitb.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Krishna",college:"IIT Bombay",yearOfStudy:"Senior",interests:["Quantum Computing","Physics"],skillsHave:["Python","Qiskit"],skillsWant:["C++","Linear Algebra"],externalProfiles:{github:"https://github.com/krishna-qc",leetcode:"https://leetcode.com/krishna",linkedin:"https://linkedin.com/in/krishna-yadav"},signals:[{type:"github_repos",value:10,label:"Repos",verified:true}],hackathons:[]},
  {id:"user_122",name:"Myra Desai",email:"myra.d@pes.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Myra",college:"PES University",yearOfStudy:"Junior",interests:["Cloud","Backend"],skillsHave:["Node.js","AWS"],skillsWant:["Go","Docker"],externalProfiles:{github:"https://github.com/myra-cloud",linkedin:"https://linkedin.com/in/myra-desai"},signals:[],hackathons:[]},
  {id:"user_123",name:"Siddharth Chopra",email:"siddharth.c@iitd.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Siddharth",college:"IIT Delhi",yearOfStudy:"Sophomore",interests:["AI","Generative AI"],skillsHave:["Python","LangChain"],skillsWant:["OpenAI API","Pinecone"],externalProfiles:{github:"https://github.com/sid-ai",leetcode:"https://leetcode.com/siddharth",linkedin:"https://linkedin.com/in/siddharth-chopra"},signals:[],hackathons:[{eventName:"HackMIT",year:"2024",role:"Participant",verified:true}]},
  {id:"user_124",name:"Anvi Kulkarni",email:"anvi.k@coep.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Anvi",college:"COEP Pune",yearOfStudy:"Senior",interests:["Automotive","Embedded"],skillsHave:["C","MATLAB"],skillsWant:["Simulink","CAN Protocol"],externalProfiles:{github:"https://github.com/anvi-auto",linkedin:"https://linkedin.com/in/anvi-kulkarni"},signals:[],hackathons:[]},
  {id:"user_125",name:"Aryan Kapoor",email:"aryan.k@bits.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Aryan",college:"BITS Goa",yearOfStudy:"Junior",interests:["Fintech","Trading"],skillsHave:["Python","Pandas"],skillsWant:["C++","Low Latency"],externalProfiles:{github:"https://github.com/aryan-fin",leetcode:"https://leetcode.com/aryan",linkedin:"https://linkedin.com/in/aryan-kapoor"},signals:[{type:"leetcode_solved",value:450,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_126",name:"Riya Bansal",email:"riya.b@nsut.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Riya",college:"NSUT",yearOfStudy:"Sophomore",interests:["Web Dev","Fullstack"],skillsHave:["MERN Stack"],skillsWant:["Next.js","TypeScript"],externalProfiles:{github:"https://github.com/riya-web",linkedin:"https://linkedin.com/in/riya-bansal"},signals:[{type:"github_repos",value:20,label:"Repos",verified:true}],hackathons:[{eventName:"HackThisFall",year:"2023",role:"Winner",verified:true}]},
  {id:"user_127",name:"Kabir Sengupta",email:"kabir.s@isi.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Kabir",college:"ISI Kolkata",yearOfStudy:"Senior",interests:["Stats","ML Theory"],skillsHave:["R","Python"],skillsWant:["Julia","Bayesian Stats"],externalProfiles:{github:"https://github.com/kabir-stat",linkedin:"https://linkedin.com/in/kabir-sengupta"},signals:[],hackathons:[]},
  {id:"user_128",name:"Tara Pillai",email:"tara.p@cet.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Tara",college:"CET Trivandrum",yearOfStudy:"Junior",interests:["Power Systems","Grid"],skillsHave:["MATLAB","Python"],skillsWant:["IoT","Smart Grid"],externalProfiles:{github:"https://github.com/tara-eee",linkedin:"https://linkedin.com/in/tara-pillai"},signals:[],hackathons:[]},
  {id:"user_129",name:"Dhruv Khurana",email:"dhruv.k@iitr.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Dhruv",college:"IIT Roorkee",yearOfStudy:"Freshman",interests:["App Dev","Android"],skillsHave:["Java","XML"],skillsWant:["Kotlin","Jetpack Compose"],externalProfiles:{github:"https://github.com/dhruv-app",linkedin:"https://linkedin.com/in/dhruv-khurana"},signals:[],hackathons:[]},
  {id:"user_130",name:"Zara Sheikh",email:"zara.s@jamia.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Zara",college:"Jamia Millia Islamia",yearOfStudy:"Senior",interests:["Civil","AutoCAD"],skillsHave:["AutoCAD","Revit"],skillsWant:["Python","STAAD.Pro"],externalProfiles:{github:"https://github.com/zara-civil",linkedin:"https://linkedin.com/in/zara-sheikh"},signals:[],hackathons:[]},
  {id:"user_131",name:"Advait Nambiar",email:"advait.n@nitk.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Advait",college:"NIT Surathkal",yearOfStudy:"Junior",interests:["Cybersecurity","CTF"],skillsHave:["Python","Burp Suite"],skillsWant:["Reverse Eng","Assembly"],externalProfiles:{github:"https://github.com/advait-sec",leetcode:"https://leetcode.com/advait",linkedin:"https://linkedin.com/in/advait-nambiar"},signals:[{type:"leetcode_solved",value:180,label:"Solved",verified:true}],hackathons:[{eventName:"HackTheBox Uni CTF",year:"2024",role:"Finalist",verified:true}]},
  {id:"user_132",name:"Prisha Dutta",email:"prisha.d@iitg.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Prisha",college:"IIT Guwahati",yearOfStudy:"Sophomore",interests:["Design","UI/UX"],skillsHave:["Figma","Adobe XD"],skillsWant:["Blender","Spline"],externalProfiles:{github:"https://github.com/prisha-des",linkedin:"https://linkedin.com/in/prisha-dutta"},signals:[{type:"behance_projects",value:8,label:"Projects",verified:true}],hackathons:[]},
  {id:"user_133",name:"Samarth Hegde",email:"samarth.h@rvce.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Samarth",college:"RVCE",yearOfStudy:"Senior",interests:["Backend","Distributed Sys"],skillsHave:["Go","gRPC"],skillsWant:["Rust","Kafka"],externalProfiles:{github:"https://github.com/samarth-sys",leetcode:"https://leetcode.com/samarth",linkedin:"https://linkedin.com/in/samarth-hegde"},signals:[{type:"github_repos",value:60,label:"Repos",verified:true}],hackathons:[]},
  {id:"user_134",name:"Navya Kaur",email:"navya.k@pu.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Navya",college:"Panjab University",yearOfStudy:"Junior",interests:["Data Analysis","Viz"],skillsHave:["Python","Tableau"],skillsWant:["PowerBI","SQL"],externalProfiles:{github:"https://github.com/navya-data",linkedin:"https://linkedin.com/in/navya-kaur"},signals:[],hackathons:[]},
  {id:"user_135",name:"Veer Marathe",email:"veer.m@vjti.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Veer",college:"VJTI Mumbai",yearOfStudy:"Sophomore",interests:["Robotics","Drone"],skillsHave:["C++","ArduPilot"],skillsWant:["ROS2","Python"],externalProfiles:{github:"https://github.com/veer-bot",linkedin:"https://linkedin.com/in/veer-marathe"},signals:[],hackathons:[{eventName:"e-Yantra",year:"2024",role:"Finalist",verified:true}]},
  {id:"user_136",name:"Siya Chawla",email:"siya.c@thapar.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Siya",college:"Thapar Institute",yearOfStudy:"Freshman",interests:["Web Dev","Frontend"],skillsHave:["HTML","JS"],skillsWant:["React","Bootstrap"],externalProfiles:{github:"https://github.com/siya-web",linkedin:"https://linkedin.com/in/siya-chawla"},signals:[],hackathons:[]},
  {id:"user_137",name:"Shaurya Sinha",email:"shaurya.s@bits.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Shaurya",college:"BITS Hyderabad",yearOfStudy:"Senior",interests:["Product Mgmt","Tech"],skillsHave:["Jira","Python"],skillsWant:["SQL","Mixpanel"],externalProfiles:{github:"https://github.com/shaurya-pm",linkedin:"https://linkedin.com/in/shaurya-sinha"},signals:[],hackathons:[{eventName:"Unstop PM Challenge",year:"2023",role:"Winner",verified:true}]},
  {id:"user_138",name:"Tanvi Bhattacharya",email:"tanvi.b@ju.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Tanvi",college:"Jadavpur University",yearOfStudy:"Junior",interests:["NLP","Linguistics"],skillsHave:["Python","SpaCy"],skillsWant:["BERT","LLMs"],externalProfiles:{github:"https://github.com/tanvi-nlp",leetcode:"https://leetcode.com/tanvi",linkedin:"https://linkedin.com/in/tanvi-bhattacharya"},signals:[{type:"leetcode_solved",value:210,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_139",name:"Ranveer Gill",email:"ranveer.g@pec.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ranveer",college:"PEC Chandigarh",yearOfStudy:"Senior",interests:["Aerospace","CFD"],skillsHave:["Python","Ansys"],skillsWant:["OpenFOAM","C++"],externalProfiles:{github:"https://github.com/ranveer-aero",linkedin:"https://linkedin.com/in/ranveer-gill"},signals:[],hackathons:[]},
  {id:"user_140",name:"Aaliyah Khan",email:"aaliyah.k@amu.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Aaliyah",college:"Aligarh Muslim University",yearOfStudy:"Sophomore",interests:["EdTech","Content"],skillsHave:["Python","Video Editing"],skillsWant:["React","LMS"],externalProfiles:{github:"https://github.com/aaliyah-ed",linkedin:"https://linkedin.com/in/aaliyah-khan"},signals:[],hackathons:[]},
  {id:"user_141",name:"Mohit Agarwal",email:"mohit.a@iiitb.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Mohit",college:"IIIT Bangalore",yearOfStudy:"Junior",interests:["Data Eng","Cloud"],skillsHave:["SQL","Azure"],skillsWant:["Snowflake","Airflow"],externalProfiles:{github:"https://github.com/mohit-data",leetcode:"https://leetcode.com/mohit",linkedin:"https://linkedin.com/in/mohit-agarwal"},signals:[],hackathons:[]},
  {id:"user_142",name:"Jiya Tandon",email:"jiya.t@sastra.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Jiya",college:"SASTRA University",yearOfStudy:"Senior",interests:["Bioinformatics","Genomics"],skillsHave:["Python","R"],skillsWant:["Biopython","ML"],externalProfiles:{github:"https://github.com/jiya-bio",linkedin:"https://linkedin.com/in/jiya-tandon"},signals:[],hackathons:[{eventName:"BioHack",year:"2023",role:"Winner",verified:true}]},
  {id:"user_143",name:"Utkarsh Pandey",email:"utkarsh.p@bhu.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Utkarsh",college:"IIT BHU",yearOfStudy:"Sophomore",interests:["Material Sci","Nano"],skillsHave:["Python","LAMMPS"],skillsWant:["Matlab","DFT"],externalProfiles:{github:"https://github.com/utkarsh-mat",linkedin:"https://linkedin.com/in/utkarsh-pandey"},signals:[],hackathons:[]},
  {id:"user_144",name:"Naina Kaur",email:"naina.k@lpu.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Naina",college:"LPU",yearOfStudy:"Freshman",interests:["Cybersecurity","Ethical Hacking"],skillsHave:["Linux","Network"],skillsWant:["Python","Metasploit"],externalProfiles:{github:"https://github.com/naina-sec",linkedin:"https://linkedin.com/in/naina-kaur"},signals:[],hackathons:[]},
  {id:"user_145",name:"Harsh Vardhan",email:"harsh.v@iitm.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Harsh",college:"IIT Madras",yearOfStudy:"Senior",interests:["HFT","Algorithms"],skillsHave:["C++","Python"],skillsWant:["FPGA","Verilog"],externalProfiles:{github:"https://github.com/harsh-hft",leetcode:"https://leetcode.com/harsh",linkedin:"https://linkedin.com/in/harsh-vardhan"},signals:[{type:"codeforces_rating",value:1900,label:"Rating",verified:true}],hackathons:[]},
  {id:"user_146",name:"Esha Deol",email:"esha.d@symbiosis.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Esha",college:"Symbiosis Pune",yearOfStudy:"Junior",interests:["UI/UX","Frontend"],skillsHave:["Figma","React"],skillsWant:["Vue.js","GSAP"],externalProfiles:{github:"https://github.com/esha-ui",linkedin:"https://linkedin.com/in/esha-deol"},signals:[],hackathons:[]},
  {id:"user_147",name:"Nakul Chauhan",email:"nakul.c@manipal.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Nakul",college:"Manipal Jaipur",yearOfStudy:"Sophomore",interests:["AR/VR","Game Dev"],skillsHave:["Unity","C#"],skillsWant:["ARCore","Blender"],externalProfiles:{github:"https://github.com/nakul-xr",linkedin:"https://linkedin.com/in/nakul-chauhan"},signals:[],hackathons:[{eventName:"Meta Spark Hack",year:"2024",role:"Participant",verified:true}]},
  {id:"user_148",name:"Fatima Sheikh",email:"fatima.s@jmi.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima",college:"Jamia Millia Islamia",yearOfStudy:"Junior",interests:["Web Dev","Open Source"],skillsHave:["JavaScript","React"],skillsWant:["Node.js","GraphQL"],externalProfiles:{github:"https://github.com/fatima-os",leetcode:"https://leetcode.com/fatima",linkedin:"https://linkedin.com/in/fatima-sheikh"},signals:[{type:"github_prs",value:25,label:"Merged PRs",verified:true}],hackathons:[]},
  {id:"user_149",name:"Omkar Patil",email:"omkar.p@coep.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Omkar",college:"COEP Pune",yearOfStudy:"Senior",interests:["Automotive","EV"],skillsHave:["MATLAB","Simulink"],skillsWant:["Battery Mgmt","C"],externalProfiles:{github:"https://github.com/omkar-ev",linkedin:"https://linkedin.com/in/omkar-patil"},signals:[],hackathons:[]},
  {id:"user_150",name:"Kiara Advani",email:"kiara.a@nmims.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Kiara",college:"NMIMS Mumbai",yearOfStudy:"Freshman",interests:["Business","Tech"],skillsHave:["Excel","Python"],skillsWant:["SQL","Tableau"],externalProfiles:{github:"https://github.com/kiara-biz",linkedin:"https://linkedin.com/in/kiara-advani"},signals:[],hackathons:[]},
  {id:"user_151",name:"Yash Soni",email:"yash.s@nirma.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Yash",college:"Nirma University",yearOfStudy:"Junior",interests:["DevOps","Cloud"],skillsHave:["AWS","Docker"],skillsWant:["Jenkins","Terraform"],externalProfiles:{github:"https://github.com/yash-ops",linkedin:"https://linkedin.com/in/yash-soni"},signals:[],hackathons:[]},
  {id:"user_152",name:"Gauri Shankar",email:"gauri.s@bhu.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Gauri",college:"BHU",yearOfStudy:"Senior",interests:["AgriTech","IoT"],skillsHave:["Python","Arduino"],skillsWant:["LoRaWAN","ML"],externalProfiles:{github:"https://github.com/gauri-agri",linkedin:"https://linkedin.com/in/gauri-shankar"},signals:[],hackathons:[{eventName:"Smart India Hackathon",year:"2023",role:"Finalist",verified:true}]},
  {id:"user_153",name:"Bhavya Jain",email:"bhavya.j@iitb.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Bhavya",college:"IIT Bombay",yearOfStudy:"Sophomore",interests:["Blockchain","Crypto"],skillsHave:["Solidity","Rust"],skillsWant:["Zero Knowledge","Go"],externalProfiles:{github:"https://github.com/bhavya-web3",leetcode:"https://leetcode.com/bhavya",linkedin:"https://linkedin.com/in/bhavya-jain"},signals:[],hackathons:[]},
  {id:"user_154",name:"Dev Kumar",email:"dev.k@nit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Dev",college:"NIT Calicut",yearOfStudy:"Junior",interests:["Embedded","Firmware"],skillsHave:["C","RTOS"],skillsWant:["Rust","PCB Design"],externalProfiles:{github:"https://github.com/dev-emb",linkedin:"https://linkedin.com/in/dev-kumar"},signals:[],hackathons:[]},
  {id:"user_155",name:"Ira Saxena",email:"ira.s@igdtuw.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ira",college:"IGDTUW Delhi",yearOfStudy:"Senior",interests:["AI","Computer Vision"],skillsHave:["Python","OpenCV"],skillsWant:["PyTorch","YOLO"],externalProfiles:{github:"https://github.com/ira-cv",leetcode:"https://leetcode.com/ira",linkedin:"https://linkedin.com/in/ira-saxena"},signals:[{type:"leetcode_solved",value:330,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_156",name:"Manan Vohra",email:"manan.v@bits.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Manan",college:"BITS Pilani",yearOfStudy:"Freshman",interests:["Web Dev","Fullstack"],skillsHave:["JS","HTML"],skillsWant:["React","Node.js"],externalProfiles:{github:"https://github.com/manan-web",linkedin:"https://linkedin.com/in/manan-vohra"},signals:[],hackathons:[]},
  {id:"user_157",name:"Priti Das",email:"priti.d@kiit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Priti",college:"KIIT Bhubaneswar",yearOfStudy:"Junior",interests:["Cloud","Azure"],skillsHave:["C#",".NET"],skillsWant:["Azure DevOps","SQL"],externalProfiles:{github:"https://github.com/priti-cloud",linkedin:"https://linkedin.com/in/priti-das"},signals:[],hackathons:[]},
  {id:"user_158",name:"Chetan Bhagat",email:"chetan.b@iitd.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Chetan",college:"IIT Delhi",yearOfStudy:"Senior",interests:["Quant","Math"],skillsHave:["Python","R"],skillsWant:["C++","Stochastic Calc"],externalProfiles:{github:"https://github.com/chetan-quant",leetcode:"https://leetcode.com/chetan",linkedin:"https://linkedin.com/in/chetan-bhagat"},signals:[{type:"leetcode_solved",value:550,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_159",name:"Zoya Akhtar",email:"zoya.a@srishti.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Zoya",college:"Srishti Manipal",yearOfStudy:"Sophomore",interests:["UX Design","HCI"],skillsHave:["Figma","Sketch"],skillsWant:["Protopie","React"],externalProfiles:{github:"https://github.com/zoya-des",linkedin:"https://linkedin.com/in/zoya-akhtar"},signals:[],hackathons:[]},
  {id:"user_160",name:"Rishi Kapoor",email:"rishi.k@vit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Rishi",college:"VIT Chennai",yearOfStudy:"Junior",interests:["Game Dev","Mobile"],skillsHave:["Unity","C#"],skillsWant:["Unreal","C++"],externalProfiles:{github:"https://github.com/rishi-game",linkedin:"https://linkedin.com/in/rishi-kapoor"},signals:[],hackathons:[{eventName:"Global Game Jam",year:"2024",role:"Participant",verified:true}]},
  {id:"user_161",name:"Sana Mirza",email:"sana.m@jntu.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Sana",college:"JNTU Hyderabad",yearOfStudy:"Senior",interests:["Database","Backend"],skillsHave:["SQL","PostgreSQL"],skillsWant:["MongoDB","Redis"],externalProfiles:{github:"https://github.com/sana-db",linkedin:"https://linkedin.com/in/sana-mirza"},signals:[],hackathons:[]},
  {id:"user_162",name:"Varun Dhawan",email:"varun.d@mit.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Varun",college:"MIT Pune",yearOfStudy:"Sophomore",interests:["Robotics","Mechatronics"],skillsHave:["Python","ROS"],skillsWant:["SolidWorks","C++"],externalProfiles:{github:"https://github.com/varun-bot",linkedin:"https://linkedin.com/in/varun-dhawan"},signals:[],hackathons:[]},
  {id:"user_163",name:"Anika Seth",email:"anika.s@iiit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Anika",college:"IIIT Allahabad",yearOfStudy:"Junior",interests:["CP","Algorithms"],skillsHave:["C++","Java"],skillsWant:["Python","Segment Trees"],externalProfiles:{github:"https://github.com/anika-cp",leetcode:"https://leetcode.com/anika",linkedin:"https://linkedin.com/in/anika-seth"},signals:[{type:"codechef_rating",value:1850,label:"Rating",verified:true}],hackathons:[]},
  {id:"user_164",name:"Tanishq Roy",email:"tanishq.r@ju.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Tanishq",college:"Jadavpur University",yearOfStudy:"Freshman",interests:["Open Source","Linux"],skillsHave:["Bash","Python"],skillsWant:["C","Kernel Dev"],externalProfiles:{github:"https://github.com/tanishq-linux",linkedin:"https://linkedin.com/in/tanishq-roy"},signals:[],hackathons:[]},
  {id:"user_165",name:"Kriti Sanon",email:"kriti.s@jiit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Kriti",college:"JIIT Noida",yearOfStudy:"Senior",interests:["Web Dev","Frontend"],skillsHave:["React","Redux"],skillsWant:["Next.js","Tailwind"],externalProfiles:{github:"https://github.com/kriti-web",linkedin:"https://linkedin.com/in/kriti-sanon"},signals:[{type:"github_repos",value:18,label:"Repos",verified:true}],hackathons:[]},
  {id:"user_166",name:"Uday Chopra",email:"uday.c@bits.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Uday",college:"BITS Pilani",yearOfStudy:"Junior",interests:["Fintech","Blockchain"],skillsHave:["Solidity","Python"],skillsWant:["Rust","Smart Contracts"],externalProfiles:{github:"https://github.com/uday-chain",linkedin:"https://linkedin.com/in/uday-chopra"},signals:[],hackathons:[{eventName:"EthIndia",year:"2022",role:"Winner",verified:true}]},
  {id:"user_167",name:"Pallavi Joshi",email:"pallavi.j@cum.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Pallavi",college:"Chandigarh University",yearOfStudy:"Sophomore",interests:["AI","Voice Tech"],skillsHave:["Python","SpeechRec"],skillsWant:["NLP","Alexa Skills"],externalProfiles:{github:"https://github.com/pallavi-voice",linkedin:"https://linkedin.com/in/pallavi-joshi"},signals:[],hackathons:[]},
  {id:"user_168",name:"Farhan Akhtar",email:"farhan.a@iitk.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Farhan",college:"IIT Kanpur",yearOfStudy:"Senior",interests:["Cybersecurity","Cryptography"],skillsHave:["Python","C"],skillsWant:["Rust","ZKP"],externalProfiles:{github:"https://github.com/farhan-sec",leetcode:"https://leetcode.com/farhan",linkedin:"https://linkedin.com/in/farhan-akhtar"},signals:[{type:"leetcode_solved",value:400,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_169",name:"Nikhil Chinapa",email:"nikhil.c@srm.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Nikhil",college:"SRM University",yearOfStudy:"Junior",interests:["Music Tech","Audio"],skillsHave:["Python","Librosa"],skillsWant:["C++","JUCE"],externalProfiles:{github:"https://github.com/nikhil-audio",linkedin:"https://linkedin.com/in/nikhil-chinapa"},signals:[],hackathons:[]},
  {id:"user_170",name:"Juhi Chawla",email:"juhi.c@mnit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Juhi",college:"MNIT Jaipur",yearOfStudy:"Freshman",interests:["Env Tech","IoT"],skillsHave:["Python","Arduino"],skillsWant:["LoRa","Data Viz"],externalProfiles:{github:"https://github.com/juhi-env",linkedin:"https://linkedin.com/in/juhi-chawla"},signals:[],hackathons:[]},
  {id:"user_171",name:"Aman Gupta",email:"aman.g@iitd.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Aman",college:"IIT Delhi",yearOfStudy:"Senior",interests:["Marketing","Tech"],skillsHave:["Python","Google Analytics"],skillsWant:["SQL","Growth Hacking"],externalProfiles:{github:"https://github.com/aman-growth",linkedin:"https://linkedin.com/in/aman-gupta"},signals:[],hackathons:[]},
  {id:"user_172",name:"Rina Roy",email:"rina.r@caluniv.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Rina",college:"Calcutta University",yearOfStudy:"Junior",interests:["Data Science","Stats"],skillsHave:["R","Python"],skillsWant:["Tableau","SQL"],externalProfiles:{github:"https://github.com/rina-data",linkedin:"https://linkedin.com/in/rina-roy"},signals:[],hackathons:[]},
  {id:"user_173",name:"Lakshya Sen",email:"lakshya.s@rvce.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Lakshya",college:"RVCE",yearOfStudy:"Sophomore",interests:["Sports Tech","AI"],skillsHave:["Python","CV"],skillsWant:["OpenCV","Pandas"],externalProfiles:{github:"https://github.com/lakshya-sport",linkedin:"https://linkedin.com/in/lakshya-sen"},signals:[],hackathons:[]},
  {id:"user_174",name:"Mithali Raj",email:"mithali.r@osmania.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Mithali",college:"Osmania University",yearOfStudy:"Senior",interests:["Leadership","Mgmt"],skillsHave:["Jira","Trello"],skillsWant:["Python","SQL"],externalProfiles:{github:"https://github.com/mithali-pm",linkedin:"https://linkedin.com/in/mithali-raj"},signals:[],hackathons:[]},
  {id:"user_175",name:"Kartik Aryan",email:"kartik.a@lpu.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Kartik",college:"LPU",yearOfStudy:"Junior",interests:["Video Streaming","Backend"],skillsHave:["Go","FFmpeg"],skillsWant:["WebRTC","HLS"],externalProfiles:{github:"https://github.com/kartik-vid",linkedin:"https://linkedin.com/in/kartik-aryan"},signals:[],hackathons:[{eventName:"HackCBS",year:"2024",role:"Participant",verified:true}]},
  {id:"user_176",name:"Sonakshi Sinha",email:"sonakshi.s@nift.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Sonakshi",college:"NIFT Delhi",yearOfStudy:"Senior",interests:["Fashion Tech","3D"],skillsHave:["CLO3D","Blender"],skillsWant:["Python","AI Design"],externalProfiles:{github:"https://github.com/sonakshi-fash",linkedin:"https://linkedin.com/in/sonakshi-sinha"},signals:[],hackathons:[]},
  {id:"user_177",name:"Dhoni Singh",email:"dhoni.s@iitkgp.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Dhoni",college:"IIT Kharagpur",yearOfStudy:"Junior",interests:["Strategy","Game Theory"],skillsHave:["Python","NashPy"],skillsWant:["C++","Algorithms"],externalProfiles:{github:"https://github.com/dhoni-game",linkedin:"https://linkedin.com/in/dhoni-singh"},signals:[],hackathons:[]},
  {id:"user_178",name:"Vidya Balan",email:"vidya.b@ict.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Vidya",college:"ICT Mumbai",yearOfStudy:"Sophomore",interests:["Chem Eng","Sim"],skillsHave:["Aspen Plus","Python"],skillsWant:["DWSIM","MATLAB"],externalProfiles:{github:"https://github.com/vidya-chem",linkedin:"https://linkedin.com/in/vidya-balan"},signals:[],hackathons:[]},
  {id:"user_179",name:"Abhishek Bachchan",email:"abhishek.b@upes.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Abhishek",college:"UPES Dehradun",yearOfStudy:"Senior",interests:["Energy","Cloud"],skillsHave:["Python","AWS"],skillsWant:["PowerBI","IoT"],externalProfiles:{github:"https://github.com/abhi-energy",linkedin:"https://linkedin.com/in/abhishek-bachchan"},signals:[],hackathons:[]},
  {id:"user_180",name:"Sanaya Irani",email:"sanaya.i@sims.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Sanaya",college:"SIMS Pune",yearOfStudy:"Junior",interests:["HealthTech","AI"],skillsHave:["Python","TensorFlow"],skillsWant:["FastAPI","Docker"],externalProfiles:{github:"https://github.com/sanaya-health",leetcode:"https://leetcode.com/sanaya",linkedin:"https://linkedin.com/in/sanaya-irani"},signals:[{type:"leetcode_solved",value:150,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_181",name:"Ranbir Kapoor",email:"ranbir.k@hr.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ranbir",college:"HR College Mumbai",yearOfStudy:"Freshman",interests:["Fintech","Web"],skillsHave:["HTML","JS"],skillsWant:["React","Solidity"],externalProfiles:{github:"https://github.com/ranbir-web",linkedin:"https://linkedin.com/in/ranbir-kapoor"},signals:[],hackathons:[]},
  {id:"user_182",name:"Deepika P",email:"deepika.p@pes.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Deepika",college:"PES University",yearOfStudy:"Senior",interests:["Fullstack","MERN"],skillsHave:["React","Node.js"],skillsWant:["GraphQL","AWS"],externalProfiles:{github:"https://github.com/deepika-dev",leetcode:"https://leetcode.com/deepika",linkedin:"https://linkedin.com/in/deepika-p"},signals:[{type:"github_repos",value:40,label:"Repos",verified:true}],hackathons:[]},
  {id:"user_183",name:"Hrithik Roshan",email:"hrithik.r@iitb.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Hrithik",college:"IIT Bombay",yearOfStudy:"Junior",interests:["AI","Fitness Tech"],skillsHave:["Python","Apple HealthKit"],skillsWant:["Swift","CoreML"],externalProfiles:{github:"https://github.com/hrithik-fit",linkedin:"https://linkedin.com/in/hrithik-roshan"},signals:[],hackathons:[]},
  {id:"user_184",name:"Alia Bhatt",email:"alia.b@nmims.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Alia",college:"NMIMS",yearOfStudy:"Sophomore",interests:["E-commerce","UX"],skillsHave:["Figma","React"],skillsWant:["Shopify","Analytics"],externalProfiles:{github:"https://github.com/alia-shop",linkedin:"https://linkedin.com/in/alia-bhatt"},signals:[],hackathons:[]},
  {id:"user_185",name:"Shahrukh Khan",email:"srk@jmi.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Shahrukh",college:"Jamia Millia Islamia",yearOfStudy:"Senior",interests:["Media Tech","Streaming"],skillsHave:["FFmpeg","Python"],skillsWant:["AWS MediaConvert","React"],externalProfiles:{github:"https://github.com/srk-tech",linkedin:"https://linkedin.com/in/shahrukh-khan"},signals:[],hackathons:[{eventName:"Smart India Hackathon",year:"2022",role:"Winner",verified:true}]},
  {id:"user_186",name:"Salman Khan",email:"salman.k@iitd.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Salman",college:"IIT Delhi",yearOfStudy:"Junior",interests:["Automotive","AI"],skillsHave:["Python","YOLO"],skillsWant:["C++","ROS"],externalProfiles:{github:"https://github.com/salman-auto",linkedin:"https://linkedin.com/in/salman-khan"},signals:[],hackathons:[]},
  {id:"user_187",name:"Aamir Khan",email:"aamir.k@bits.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Aamir",college:"BITS Pilani",yearOfStudy:"Senior",interests:["EdTech","Perfection"],skillsHave:["Python","Django"],skillsWant:["React","AWS"],externalProfiles:{github:"https://github.com/aamir-ed",linkedin:"https://linkedin.com/in/aamir-khan"},signals:[],hackathons:[]},
  {id:"user_188",name:"Priyanka Chopra",email:"priyanka.c@iiit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Priyanka",college:"IIIT Hyderabad",yearOfStudy:"Sophomore",interests:["Global Tech","AI"],skillsHave:["Python","Azure"],skillsWant:["NLP","Ethics"],externalProfiles:{github:"https://github.com/priyanka-tech",leetcode:"https://leetcode.com/priyanka",linkedin:"https://linkedin.com/in/priyanka-chopra"},signals:[],hackathons:[]},
  {id:"user_189",name:"Ranveer Singh",email:"ranveer.s@vit.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ranveer",college:"VIT Vellore",yearOfStudy:"Junior",interests:["Energy","Frontend"],skillsHave:["React","GSAP"],skillsWant:["Three.js","WebGL"],externalProfiles:{github:"https://github.com/ranveer-energy",linkedin:"https://linkedin.com/in/ranveer-singh"},signals:[],hackathons:[]},
  {id:"user_190",name:"Anushka Sharma",email:"anushka.s@bangalore.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Anushka",college:"Bangalore University",yearOfStudy:"Senior",interests:["Production","Mgmt"],skillsHave:["Jira","Asana"],skillsWant:["Python","SQL"],externalProfiles:{github:"https://github.com/anushka-prod",linkedin:"https://linkedin.com/in/anushka-sharma"},signals:[],hackathons:[]},
  {id:"user_191",name:"Virat Kohli",email:"virat.k@dtu.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Virat",college:"DTU",yearOfStudy:"Junior",interests:["Performance","C++"],skillsHave:["C++","Assembly"],skillsWant:["Rust","Low Level"],externalProfiles:{github:"https://github.com/virat-cpp",leetcode:"https://leetcode.com/virat",linkedin:"https://linkedin.com/in/virat-kohli"},signals:[{type:"leetcode_solved",value:700,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_192",name:"Rohit Sharma",email:"rohit.s@mumbai.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Rohit",college:"Mumbai University",yearOfStudy:"Senior",interests:["Leadership","Strategy"],skillsHave:["Python","Excel"],skillsWant:["SQL","Tableau"],externalProfiles:{github:"https://github.com/rohit-cap",linkedin:"https://linkedin.com/in/rohit-sharma"},signals:[],hackathons:[]},
  {id:"user_193",name:"Smriti Mandhana",email:"smriti.m@sangli.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Smriti",college:"Walchand College",yearOfStudy:"Sophomore",interests:["Sports Analytics","AI"],skillsHave:["Python","Pandas"],skillsWant:["R","Matplotlib"],externalProfiles:{github:"https://github.com/smriti-ana",linkedin:"https://linkedin.com/in/smriti-mandhana"},signals:[],hackathons:[{eventName:"HackThisFall",year:"2024",role:"Winner",verified:true}]},
  {id:"user_194",name:"Hardik Pandya",email:"hardik.p@baroda.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Hardik",college:"MSU Baroda",yearOfStudy:"Junior",interests:["All rounder","Fullstack"],skillsHave:["MERN Stack","Flutter"],skillsWant:["Firebase"],externalProfiles:{github:"https://github.com/hardik-dev",linkedin:"https://linkedin.com/in/hardik-pandya"},signals:[],hackathons:[]},
  {id:"user_195",name:"Ravindra Jadeja",email:"ravindra.j@saurashtra.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Ravindra",college:"Saurashtra University",yearOfStudy:"Senior",interests:["Fielding","Automation"],skillsHave:["Python","Selenium"],skillsWant:["Puppeteer","Playwright"],externalProfiles:{github:"https://github.com/jadeja-auto",linkedin:"https://linkedin.com/in/ravindra-jadeja"},signals:[],hackathons:[]},
  {id:"user_196",name:"Jasprit Bumrah",email:"jasprit.b@ahmedabad.edu",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Jasprit",college:"Ahmedabad University",yearOfStudy:"Junior",interests:["Speed","Performance"],skillsHave:["C++","Rust"],skillsWant:["Go","Assembly"],externalProfiles:{github:"https://github.com/bumrah-fast",leetcode:"https://leetcode.com/bumrah",linkedin:"https://linkedin.com/in/jasprit-bumrah"},signals:[{type:"leetcode_solved",value:450,label:"Solved",verified:true}],hackathons:[]},
  {id:"user_197",name:"KL Rahul",email:"kl.r@nitk.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=KL",college:"NIT Surathkal",yearOfStudy:"Senior",interests:["Consistency","Backend"],skillsHave:["Java","Spring Boot"],skillsWant:["Kotlin","Microservices"],externalProfiles:{github:"https://github.com/kl-rahul",linkedin:"https://linkedin.com/in/kl-rahul"},signals:[],hackathons:[]},
  {id:"user_198",name:"Shubman Gill",email:"shubman.g@pu.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Shubman",college:"Panjab University",yearOfStudy:"Freshman",interests:["Next Gen","AI"],skillsHave:["Python","PyTorch"],skillsWant:["JAX","Mojo"],externalProfiles:{github:"https://github.com/shubman-ai",linkedin:"https://linkedin.com/in/shubman-gill"},signals:[],hackathons:[{eventName:"Smart India Hackathon",year:"2024",role:"Participant",verified:true}]},
  {id:"user_199",name:"Suryakumar Yadav",email:"surya.y@iitb.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Surya",college:"IIT Bombay",yearOfStudy:"Senior",interests:["360 Dev","VR"],skillsHave:["Unity","C#"],skillsWant:["Unreal","Blender"],externalProfiles:{github:"https://github.com/surya-360",linkedin:"https://linkedin.com/in/suryakumar-yadav"},signals:[],hackathons:[]},
  {id:"user_200",name:"Rishabh Pant",email:"rishabh.p@iitr.ac.in",avatarUrl:"https://api.dicebear.com/7.x/avataaars/svg?seed=Rishabh",college:"IIT Roorkee",yearOfStudy:"Junior",interests:["Risk Taking","Crypto"],skillsHave:["Solidity","Rust"],skillsWant:["DeFi","Smart Contracts"],externalProfiles:{github:"https://github.com/rishabh-web3",leetcode:"https://leetcode.com/rishabh",linkedin:"https://linkedin.com/in/rishabh-pant"},signals:[{type:"github_repos",value:22,label:"Repos",verified:true}],hackathons:[]}
];

const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj_1',
    ownerId: 'user_2',
    title: 'Distributed File System',
    description: 'A simple distributed file system using Go and gRPC to handle file replication across multiple nodes.',
    techStack: ['Go', 'gRPC'],
    tags: ['Systems', 'Backend'],
    members: ['user_2'],
    createdAt: new Date().toISOString(),
    stats: { humanTokens: 500, aiTokens: 100 }
  },
  {
    id: 'proj_2',
    ownerId: 'user_4',
    title: 'Stock Market Predictor',
    description: 'Using LSTM models to predict stock price movements based on historical data and sentiment analysis.',
    techStack: ['Python', 'PyTorch', 'React'],
    tags: ['AI', 'Finance'],
    members: ['user_4', 'user_1'],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    stats: { humanTokens: 1200, aiTokens: 800 }
  }
];

// Helper to simulate DB delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class StoreService {
  private users: User[] = [];
  private projects: Project[] = [];
  private messages: Message[] = [];
  private tasks: Task[] = [];
  private notifications: Notification[] = [];
  private currentUser: User | null = null;

  constructor() {
    this.load();
  }

  private load() {
    const sUsers = localStorage.getItem('bl_users');
    const sProjects = localStorage.getItem('bl_projects');
    const sMessages = localStorage.getItem('bl_messages');
    const sTasks = localStorage.getItem('bl_tasks');
    const sNotifications = localStorage.getItem('bl_notifications');
    const sCurrentUser = localStorage.getItem('bl_currentUser');

    const storedUsers = sUsers ? JSON.parse(sUsers) : [];
    // Merge existing mocks with new bulk data
    const mergedUsers = [...MOCK_USERS, ...BULK_USERS];
    
    // Ensure we don't duplicate if already in localStorage, but do update Mocks if logic changes
    // Simple strategy: Use merged list as base, overwrite if ID exists in storage (to keep user edits)
    // Actually for this demo, we can just use the merged list and add any *new* users from storage that aren't in the list
    // But since we want "fresh" mock data on reload for demo purposes usually, we'll re-init from mocks if storage is empty,
    // or append storage users.
    
    // Better strategy for this demo app: Always load MOCK + BULK.
    this.users = mergedUsers;
    
    // If there were customized users in local storage, we could merge them here, but for now we'll prioritize the static dataset
    // to ensure the bulk data appears immediately.

    this.projects = sProjects ? JSON.parse(sProjects) : MOCK_PROJECTS;
    this.messages = sMessages ? JSON.parse(sMessages) : [];
    this.tasks = sTasks ? JSON.parse(sTasks) : [];
    this.notifications = sNotifications ? JSON.parse(sNotifications) : [];
    this.currentUser = sCurrentUser ? JSON.parse(sCurrentUser) : null;
  }

  private save() {
    localStorage.setItem('bl_users', JSON.stringify(this.users));
    localStorage.setItem('bl_projects', JSON.stringify(this.projects));
    localStorage.setItem('bl_messages', JSON.stringify(this.messages));
    localStorage.setItem('bl_tasks', JSON.stringify(this.tasks));
    localStorage.setItem('bl_notifications', JSON.stringify(this.notifications));
    if (this.currentUser) {
      localStorage.setItem('bl_currentUser', JSON.stringify(this.currentUser));
    } else {
      localStorage.removeItem('bl_currentUser');
    }
  }

  // Auth
  async login(userId?: string): Promise<User> {
    await delay(300);
    
    let user;
    if (userId) {
        user = this.users.find(u => u.id === userId);
    }

    if (!user) {
        const email = 'demo@student.edu';
        user = this.users.find(u => u.email === email);
        if (!user) {
            user = {
                id: `user_${Date.now()}`,
                name: 'Demo Student',
                email,
                avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
                interests: [],
                skillsHave: [],
                skillsWant: [],
                externalProfiles: {},
                signals: [],
                hackathons: []
            };
            this.users.push(user);
        }
    }
    
    this.currentUser = user;
    this.save();
    return user;
  }

  logout() {
    this.currentUser = null;
    this.save();
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  getUser(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  getUsers(): User[] {
      return this.users;
  }

  updateUser(updates: Partial<User>): User {
    if (!this.currentUser) throw new Error("No user");
    this.currentUser = { ...this.currentUser, ...updates };
    this.users = this.users.map(u => u.id === this.currentUser!.id ? this.currentUser! : u);
    this.save();
    return this.currentUser;
  }

  // Admin User Operations
  adminAddUser(user: User): void {
      this.users.push(user);
      this.save();
  }

  adminUpdateUser(userId: string, updates: User): void {
      this.users = this.users.map(u => u.id === userId ? updates : u);
      if (this.currentUser && this.currentUser.id === userId) {
          this.currentUser = updates;
      }
      this.save();
  }

  adminDeleteUser(userId: string): void {
      this.users = this.users.filter(u => u.id !== userId);
      if (this.currentUser && this.currentUser.id === userId) {
          this.currentUser = null;
      }
      this.save();
  }

  // Admin Project Operations
  adminUpdateProject(projectId: string, updates: Project): void {
      this.projects = this.projects.map(p => p.id === projectId ? updates : p);
      this.save();
  }

  adminDeleteProject(projectId: string): void {
      this.projects = this.projects.filter(p => p.id !== projectId);
      this.save();
  }

  verifySignal(userId: string, signalIndex: number) {
      const user = this.users.find(u => u.id === userId);
      if (user && user.signals[signalIndex]) {
          user.signals[signalIndex].verified = true;
          this.users = this.users.map(u => u.id === userId ? user : u);
          this.save();
      }
  }

  // Projects
  getProjects(): Project[] {
    return this.projects;
  }

  getProject(id: string): Project | undefined {
    return this.projects.find(p => p.id === id);
  }

  createProject(project: Omit<Project, 'id' | 'ownerId' | 'createdAt' | 'members' | 'stats'>): Project {
    if (!this.currentUser) throw new Error("No user");
    const newProject: Project = {
      ...project,
      id: `proj_${Date.now()}`,
      ownerId: this.currentUser.id,
      members: [this.currentUser.id],
      createdAt: new Date().toISOString(),
      stats: { humanTokens: 0, aiTokens: 0 }
    };
    this.projects.push(newProject);
    this.save();
    return newProject;
  }

  updateProject(projectId: string, updates: Partial<Project>): Project {
    const index = this.projects.findIndex(p => p.id === projectId);
    if (index === -1) throw new Error("Project not found");
    
    this.projects[index] = { ...this.projects[index], ...updates };
    this.save();
    return this.projects[index];
  }

  // Invitation & Notification Logic
  sendInvitation(projectId: string, toUserId: string): void {
      if (!this.currentUser) throw new Error("No user");
      
      const existing = this.notifications.find(n => 
          n.type === 'invite' &&
          n.resourceId === projectId && 
          n.recipientId === toUserId && 
          n.status === 'pending'
      );

      if (!existing) {
          const notif: Notification = {
              id: `notif_${Date.now()}`,
              recipientId: toUserId,
              senderId: this.currentUser.id,
              type: 'invite',
              resourceId: projectId,
              status: 'pending',
              isRead: false,
              createdAt: new Date().toISOString()
          };
          this.notifications.push(notif);
          this.save();
      }
  }

  getNotifications(userId: string): Notification[] {
      return this.notifications.filter(n => n.recipientId === userId && (n.type === 'message' || n.status === 'pending' || !n.isRead));
  }

  respondToInvitation(notificationId: string, response: 'accepted' | 'rejected'): void {
      const notif = this.notifications.find(n => n.id === notificationId);
      if (notif && notif.type === 'invite') {
          notif.status = response;
          notif.isRead = true;
          if (response === 'accepted') {
              this.addMemberToProject(notif.resourceId, notif.recipientId);
          }
          this.save();
      }
  }

  markNotificationRead(notificationId: string): void {
      const notif = this.notifications.find(n => n.id === notificationId);
      if (notif) {
          notif.isRead = true;
          this.save();
      }
  }

  // Direct modification (Internal use)
  addMemberToProject(projectId: string, userId: string): void {
     const project = this.projects.find(p => p.id === projectId);
     if (project && !project.members.includes(userId)) {
         project.members.push(userId);
         this.save();
     }
  }

  removeMemberFromProject(projectId: string, userId: string): void {
     const project = this.projects.find(p => p.id === projectId);
     if (project) {
         project.members = project.members.filter(id => id !== userId);
         this.save();
     }
  }

  // Messages
  getMessages(projectId: string): Message[] {
    return this.messages.filter(m => m.projectId === projectId);
  }

  addMessage(msg: Omit<Message, 'id' | 'createdAt'>): Message {
    const newMessage: Message = {
      ...msg,
      id: `msg_${Date.now()}_${Math.random()}`,
      createdAt: new Date().toISOString()
    };
    this.messages.push(newMessage);
    
    const project = this.projects.find(p => p.id === msg.projectId);
    if (project) {
        // Token Stats
        const tokens = msg.content.split(' ').length;
        if (msg.isAiAssisted || msg.userId === 'ai') {
            project.stats.aiTokens += tokens;
        } else {
            project.stats.humanTokens += tokens;
        }

        // Notify other members
        if (this.currentUser && msg.userId !== 'ai') {
             project.members.forEach(memberId => {
                 if (memberId !== msg.userId) { // Don't notify sender
                     this.notifications.push({
                         id: `notif_${Date.now()}_${Math.random()}`,
                         recipientId: memberId,
                         senderId: msg.userId,
                         type: 'message',
                         resourceId: project.id,
                         content: `Message in ${project.title}: ${msg.content.substring(0, 30)}${msg.content.length > 30 ? '...' : ''}`,
                         isRead: false,
                         createdAt: new Date().toISOString()
                     });
                 }
             });
        }
    }

    this.save();
    return newMessage;
  }

  // Tasks
  getTasks(projectId: string): Task[] {
    return this.tasks.filter(t => t.projectId === projectId);
  }

  addTask(task: Omit<Task, 'id'>): Task {
    const newTask: Task = {
      ...task,
      id: `task_${Date.now()}_${Math.random()}`
    };
    this.tasks.push(newTask);

    // Notify other members about the new task
    const project = this.projects.find(p => p.id === task.projectId);
    if (project && this.currentUser) {
         project.members.forEach(memberId => {
             if (memberId !== this.currentUser!.id) {
                 this.notifications.push({
                     id: `notif_${Date.now()}_${Math.random()}`,
                     recipientId: memberId,
                     senderId: this.currentUser!.id,
                     type: 'message', // Treated as a generic message for now
                     resourceId: project.id,
                     content: `New Task in ${project.title}: ${task.title}`,
                     isRead: false,
                     createdAt: new Date().toISOString()
                 });
             }
         });
    }

    this.save();
    return newTask;
  }

  updateTask(taskId: string, updates: Partial<Task>): Task {
    const index = this.tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
      this.tasks[index] = { ...this.tasks[index], ...updates };
      this.save();
      return this.tasks[index];
    }
    throw new Error('Task not found');
  }

  findCollaborators(): User[] {
    if (!this.currentUser) return [];
    return this.users.filter(u => u.id !== this.currentUser!.id);
  }
}

export const store = new StoreService();