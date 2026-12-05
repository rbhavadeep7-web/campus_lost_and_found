require('dotenv').config();
const mongoose=require('mongoose'), bcrypt=require('bcryptjs');
const User=require('../src/models/User'), Item=require('../src/models/Item');
const samples=[
['Black wireless earbuds','Electronics','Black earbuds in a small charging case.','Central Library','2026-11-20','lost'],
['Blue water bottle','Other','Matte blue bottle with a silver cap.','Sports Complex','2026-11-21','found'],
['Calculus textbook','Books','Engineering mathematics textbook with notes inside.','Block B, Room 204','2026-11-22','lost'],
['Student ID card','ID Cards','ID card found near the main entrance.','Main Gate','2026-11-23','found'],
['Grey hoodie','Clothing','Grey hoodie left on a classroom chair.','Academic Block A','2026-11-24','found'],
['Silver keychain','Keys','Two keys attached to a round metal keychain.','Cafeteria','2026-11-25','lost'],
['Laptop sleeve','Accessories','Navy laptop sleeve, 14 inch.','Computer Lab 2','2026-11-26','found'],
['Red backpack','Bags','Red backpack with a small star keyring.','Auditorium','2026-11-27','lost'],
['Black umbrella','Other','Foldable black umbrella.','Parking Area','2026-11-28','found'],
['Sports watch','Accessories','Digital sports watch with black strap.','Basketball Court','2026-11-29','lost']
];
(async()=>{await mongoose.connect(process.env.MONGODB_URI);let user=await User.findOne({email:'demo.student@campus.edu'});if(!user)user=await User.create({name:'Demo Student',email:'demo.student@campus.edu',password:await bcrypt.hash('StudentDemo123!',12)});await Item.deleteMany({owner:user._id});await Item.insertMany(samples.map(x=>({title:x[0],category:x[1],description:x[2],location:x[3],eventDate:new Date(x[4]),type:x[5],owner:user._id})));if(process.env.ADMIN_EMAIL&&process.env.ADMIN_PASSWORD){let admin=await User.findOne({email:process.env.ADMIN_EMAIL});if(!admin)await User.create({name:'Portal Administrator',email:process.env.ADMIN_EMAIL,password:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:'admin'});}console.log('Seeded 10 sample items. Demo user: demo.student@campus.edu / StudentDemo123!');await mongoose.disconnect();})().catch(e=>{console.error(e);process.exit(1);});