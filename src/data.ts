export type Influencer = { id:string; name:string; email:string; phone:string; platform:string; handle:string; code:string; status:"Active"|"Pending"|"Inactive"|"Rejected"; joined:string; clicks:number; vendors:number; commission:number };
export const influencers: Influencer[] = [
 {id:"INF102",name:"Aarav Sharma",email:"aarav@example.com",phone:"+91 98765 43210",platform:"Instagram",handle:"@aaravcreates",code:"INF102",status:"Active",joined:"12 Dec 2026",clicks:1240,vendors:28,commission:48500},
 {id:"INF103",name:"Meera Kapoor",email:"meera@example.com",phone:"+91 98765 43211",platform:"YouTube",handle:"@meerakapoor",code:"INF103",status:"Active",joined:"08 Dec 2026",clicks:980,vendors:19,commission:36200},
 {id:"INF104",name:"Rohan Verma",email:"rohan@example.com",phone:"+91 98765 43212",platform:"Instagram",handle:"@rohanvisuals",code:"INF104",status:"Pending",joined:"13 Dec 2026",clicks:0,vendors:0,commission:0},
 {id:"INF105",name:"Isha Patel",email:"isha@example.com",phone:"+91 98765 43213",platform:"YouTube",handle:"@ishapatel",code:"INF105",status:"Active",joined:"02 Dec 2026",clicks:760,vendors:14,commission:21400},
 {id:"INF106",name:"Kabir Singh",email:"kabir@example.com",phone:"+91 98765 43214",platform:"Instagram",handle:"@kabirframes",code:"INF106",status:"Inactive",joined:"22 Nov 2026",clicks:430,vendors:7,commission:9800}
];
export const referrals = [
 {id:"RL-201",influencer:"Aarav Sharma",code:"INF102",url:"https://harevent.example/r/INF102",clicks:1240,vendors:28,date:"12 Dec 2026",status:"Active"},
 {id:"RL-202",influencer:"Meera Kapoor",code:"INF103",url:"https://harevent.example/r/INF103",clicks:980,vendors:19,date:"08 Dec 2026",status:"Active"},
 {id:"RL-203",influencer:"Isha Patel",code:"INF105",url:"https://harevent.example/r/INF105",clicks:760,vendors:14,date:"02 Dec 2026",status:"Active"},
 {id:"RL-204",influencer:"Kabir Singh",code:"INF106",url:"https://harevent.example/r/INF106",clicks:430,vendors:7,date:"22 Nov 2026",status:"Inactive"}
];
export const vendors = [
 {id:"VEN-501",name:"The Grand Palace",influencer:"Aarav Sharma",code:"INF102",date:"13 Dec 2026",status:"Verified"},
 {id:"VEN-502",name:"Bloom & Bliss Decor",influencer:"Meera Kapoor",code:"INF103",date:"12 Dec 2026",status:"Verified"},
 {id:"VEN-503",name:"Royal Caterers",influencer:"Aarav Sharma",code:"INF102",date:"11 Dec 2026",status:"Verified"},
 {id:"VEN-504",name:"LensCraft Studio",influencer:"Isha Patel",code:"INF105",date:"10 Dec 2026",status:"Under Review"},
 {id:"VEN-505",name:"DreamDay Events",influencer:"Meera Kapoor",code:"INF103",date:"09 Dec 2026",status:"Verified"}
];
export const income = [
 {id:"TXN-8001",vendor:"The Grand Palace",influencer:"Aarav Sharma",amount:85000,eligible:75000,date:"13 Dec 2026",status:"Successful"},
 {id:"TXN-8002",vendor:"Bloom & Bliss Decor",influencer:"Meera Kapoor",amount:42000,eligible:40000,date:"12 Dec 2026",status:"Successful"},
 {id:"TXN-8003",vendor:"Royal Caterers",influencer:"Aarav Sharma",amount:30000,eligible:0,date:"11 Dec 2026",status:"Pending"},
 {id:"TXN-8004",vendor:"LensCraft Studio",influencer:"Isha Patel",amount:18000,eligible:16000,date:"10 Dec 2026",status:"Refunded"}
];
export const commissions = [
 {id:"COM-301",influencer:"Aarav Sharma",vendor:"The Grand Palace",eligible:75000,rate:10,amount:7500,status:"Pending",date:"13 Dec 2026"},
 {id:"COM-302",influencer:"Meera Kapoor",vendor:"Bloom & Bliss Decor",eligible:40000,rate:10,amount:4000,status:"Approved",date:"12 Dec 2026"},
 {id:"COM-303",influencer:"Isha Patel",vendor:"LensCraft Studio",eligible:16000,rate:8,amount:1280,status:"Reversed",date:"10 Dec 2026"},
 {id:"COM-304",influencer:"Aarav Sharma",vendor:"Royal Caterers",eligible:50000,rate:10,amount:5000,status:"Under Review",date:"09 Dec 2026"}
];
export const payouts = [
 {id:"PAY-101",influencer:"Aarav Sharma",amount:7500,request:"13 Dec 2026",payment:"—",reference:"—",status:"Requested"},
 {id:"PAY-102",influencer:"Meera Kapoor",amount:12000,request:"10 Dec 2026",payment:"—",reference:"—",status:"Under Review"},
 {id:"PAY-103",influencer:"Isha Patel",amount:8500,request:"05 Dec 2026",payment:"08 Dec 2026",reference:"UTR123456",status:"Paid"}
];
export const money = (n:number) => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);