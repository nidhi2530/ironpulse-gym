export const seedCatalog = {
pl:[['Basic',1,1500,0,'Gym floor, locker, free assessment'],['Standard',3,4000,5,'Floor, group classes, locker'],['Premium',6,7500,10,'All classes, diet plan, 2 PT a month'],['Student',3,3000,20,'Off-peak access with student ID'],['Annual',12,13000,15,'All access, weekly PT, diet and workout plan']],
tr:[['Rahul Verma','Strength & Conditioning'],['Neha Joshi','Yoga & Mobility'],['Arjun Rao','Bodybuilding'],['Pooja Shah','HIIT & Cardio'],['Sameer Khan','CrossFit'],['Isha Bhatt','Pilates & Core']],
wk:[['Foundation Full Body','Fat loss',0,'Goblet squat 3×12 · Push-up 3×10 · Row 3×12 · Plank 3×40s',3],['Flow and Mobility','Flexibility',0,'Sun salutation · Hip openers · Spine twists · Deep stretch',1],['Power Builder','Muscle gain',1,'Squat 4×8 · Bench 4×8 · Deadlift 3×5 · Press 3×10',0],['Core Reset','Endurance',1,'Dead bug · Pallof press · Hollow hold · Roll-outs',5],['Bodybuilder Split','Muscle gain',2,'Chest/Tri · Back/Bi · Legs · Shoulders · Arms',2],['WOD Engine','Endurance',2,'Thrusters · Pull-ups · Box jumps · Kettlebell swings',4]],
dt:[['Lean Cut',1800,140,'Oats and eggs · Chicken salad · Greek yogurt · Dal and veggies'],['Lean Bulk',2800,180,'Paneer paratha · Rice and chicken · Peanut shake · Eggs and roti'],['Balance',2200,110,'Poha · Roti, sabzi, dal · Fruit bowl · Light dinner'],['Vegetarian Strength',2400,130,'Moong chilla · Rajma rice · Tofu stir-fry · Sprouts']],
dc:[['Meera Kapoor','Weight management',9,4.9],['Kunal Sethi','Sports nutrition',7,4.8],['Anita Rao','Plant-based diets',11,4.9]],
cl:[['Mon','06:00','Mobility Flow',1,'Yoga Studio',20,12],['Mon','18:00','HIIT Cardio Blast',3,'Cardio Deck',30,26],['Tue','07:00','Strength Basics',0,'Free Weights',16,9],['Wed','18:30','Core and Pilates',5,'Studio B',18,18],['Thu','19:00','CrossFit WOD',4,'CrossFit Box',24,17],['Fri','06:30','Power Hour',0,'Free Weights',16,11],['Sat','09:00','Open Yoga',1,'Yoga Studio',25,14]],
ev:[['HIIT Bootcamp','20 Dec 2026',30,22,300],['Sunrise Yoga Retreat','27 Dec 2026',20,12,0],['Powerlifting Meet','10 Jan 2027',40,31,500],['CrossFit Challenge','2 Feb 2027',25,25,400]],
eq:[['Treadmill X9','Cardio','working'],['Olympic Barbell Set','Strength','working'],['Cable Crossover','Strength','working'],['Rowing Machine','Cardio','working'],['Leg Press','Strength','maintenance'],['Spin Bike Pro','Cardio','working'],['Smith Machine','Strength','maintenance'],['Yoga Mat Station','Studio','working']],
rev:[['Jul',9.8],['Aug',12.4],['Sep',15.1],['Oct',17.8],['Nov',14.6],['Dec',19.2]],
qz:[['Main goal?',['Lose fat','Build muscle','Get flexible','Build endurance']],['Experience?',['Beginner','Intermediate','Advanced']],['Days a week?',['2 to 3','4 to 5','6 or more']],['Diet?',['Vegetarian','Eats everything']],['Budget?',['Under ₹2,000/mo','₹2,000 to ₹4,000','Flexible']]]};

export const seedMembers = [['Aarav Sharma',2,'active'],['Priya Patil',1,'active'],['Rohan Deshmukh',4,'active'],['Sneha Kulkarni',0,'expired'],['Vikram Singh',1,'expiring'],['Ananya Iyer',2,'active']];

export const seedUsers = [['member','Aarav Sharma','member@demo.com','Member@123'],['trainer','Rahul Verma','trainer@demo.com','Trainer@123'],['dietitian','Meera Kapoor','dietitian@demo.com','Diet@1234'],['admin','Front Desk','admin@demo.com','Admin@123']];

export function createSeedAttendance() {
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const members = [
    { id: 'm1', name: 'Aarav Sharma', checkin: '06:08', checkout: '08:02', trainer: 'Rahul Verma', plan: 'Power Builder' },
    { id: 'm2', name: 'Priya Patil', checkin: '07:14', checkout: '08:33', trainer: 'Neha Joshi', plan: 'Flow and Mobility' },
    { id: 'm3', name: 'Rohan Deshmukh', checkin: '08:05', checkout: '', trainer: 'Arjun Rao', plan: 'Bodybuilder Split' },
    { id: 'm4', name: 'Sneha Kulkarni', checkin: '09:12', checkout: '10:26', trainer: 'Pooja Shah', plan: 'Foundation Full Body' },
    { id: 'm5', name: 'Vikram Singh', checkin: '10:03', checkout: '', trainer: 'Rahul Verma', plan: 'WOD Engine' },
  ].map((visit) => ({ ...visit, date }));
  const trainers = [
    { id: 't1', name: 'Rahul Verma', checkin: '05:45', checkout: '13:30' },
    { id: 't2', name: 'Neha Joshi', checkin: '06:00', checkout: '' },
    { id: 't3', name: 'Arjun Rao', checkin: '07:20', checkout: '12:45' },
    { id: 't4', name: 'Pooja Shah', checkin: '09:00', checkout: '14:15' },
  ].map((shift) => ({ ...shift, date }));
  return { members, trainers };
}

export const seedRecipes = {
hp:[['Paneer bhurji wrap','20 min',420,28,'150 g paneer, crumbled; 1 small onion, chopped; 1 tomato, chopped; 1 green chilli; 1/2 tsp turmeric; 1 tsp oil; 1 whole-wheat roti','Heat the oil and soften the onion and chilli; Add the tomato and turmeric and cook for 3 minutes; Stir in the paneer and cook for 4 minutes; Spoon onto the roti and roll up'],
['Chicken tikka bowl','35 min',520,42,'150 g chicken breast; 3 tbsp curd; 1 tsp tikka masala; 1/2 cup cooked brown rice; cucumber and onion slices; lemon wedge','Marinate the chicken in curd and masala for 20 minutes; Grill or pan-sear for 8 minutes a side until cooked through; Slice and serve over rice with salad and lemon'],
['Egg white veggie omelette','15 min',310,26,'4 egg whites and 1 whole egg; 1/4 cup chopped spinach; 1/4 cup chopped capsicum; salt and pepper; 1 tsp olive oil','Whisk the eggs with salt and pepper; Saute the vegetables in oil for 2 minutes; Pour in the eggs and cook until set; Fold and serve with a slice of toast'],
['Greek yogurt chia parfait','5 min',280,22,'200 g Greek yogurt; 1 tbsp chia seeds; 1/2 cup berries; 1 tbsp chopped almonds; 1 tsp honey','Layer the yogurt in a glass; Stir the chia seeds into the top layer and rest for 5 minutes; Add berries, almonds and honey']],
in:[['Moong dal chilla','20 min',260,16,'1 cup soaked moong dal; 1 green chilli; 1 inch ginger; 1/2 tsp cumin; chopped onion and coriander; salt; 1 tsp oil','Blend the dal with chilli, ginger and salt into a smooth batter; Stir in cumin, onion and coriander; Pour a ladle onto a hot pan and spread thin; Cook both sides until golden; Serve with mint chutney'],
['Rajma rice bowl','40 min',480,20,'1 cup cooked rajma; 1 onion and 2 tomatoes, pureed; 1 tsp ginger-garlic paste; 1 tsp rajma masala; 1 cup cooked rice; coriander','Fry the onion until golden and add the ginger-garlic paste; Add the tomato puree and masala and cook for 5 minutes; Add the rajma with 1/2 cup water and simmer for 15 minutes; Serve over rice with coriander'],
['Dal tadka with jeera rice','35 min',450,18,'1/2 cup toor dal; 1/2 tsp turmeric; 1 tsp ghee; 1 tsp cumin seeds; 2 garlic cloves; 1 dried red chilli; 1 cup cooked jeera rice','Pressure cook the dal with turmeric and salt until soft; Heat the ghee and splutter the cumin, garlic and chilli; Pour the tadka over the dal and stir; Serve with jeera rice'],
['Chicken curry with roti','45 min',540,38,'200 g chicken pieces; 1 onion and 2 tomatoes, chopped; 1 tbsp ginger-garlic paste; 1 tsp curry masala; 1 tsp oil; 2 whole-wheat rotis','Brown the onion in oil and add the paste; Add the tomato and masala and cook until the oil separates; Add the chicken and 1/2 cup water, cover and cook for 20 minutes; Serve with the rotis']],
vg:[['Tofu veggie stir-fry','20 min',360,24,'150 g firm tofu, cubed; broccoli, carrot and capsicum; 1 tbsp soy sauce; 1 tsp sesame oil; 1 garlic clove; 1 tsp sesame seeds','Pan-fry the tofu until golden and set aside; Stir-fry the garlic and vegetables for 4 minutes; Add the soy sauce and tofu and toss for 2 minutes; Top with sesame seeds'],
['Chickpea quinoa salad','15 min',390,19,'1 cup cooked chickpeas; 1/2 cup cooked quinoa; cucumber, tomato and red onion; 1 tbsp lemon juice; 1 tsp olive oil; chaat masala','Combine the chickpeas, quinoa and chopped vegetables; Dress with lemon juice, oil and chaat masala; Toss and serve cold'],
['Sprouts and paneer salad','10 min',330,23,'1 cup steamed sprouts; 100 g paneer, cubed; chopped cucumber and tomato; lemon juice; black salt and pepper; mint leaves','Lightly toast the paneer cubes in a dry pan; Mix with the sprouts and vegetables; Season with lemon, black salt and pepper; Garnish with mint'],
['Besan cheela with mint curd','20 min',300,15,'1/2 cup besan; 1 small onion and 1 tomato, chopped; 1/4 tsp turmeric; 1/2 tsp ajwain; 1/2 cup curd; mint leaves; 1 tsp oil','Whisk the besan with water, turmeric, ajwain and salt into a thin batter; Stir in the onion and tomato; Cook on a hot pan with oil until golden on both sides; Blend the curd with mint and serve alongside']]};;

export const seedCoachAnswers = {'What should I eat today?':'You’re on Lean Bulk: 2,800 kcal and 180 g protein. Add a paneer or egg meal within an hour of training.','Plan my week':'Mon upper body, Tue HIIT, Wed rest, Thu legs, Fri core and yoga. Sat optional cardio.','How is my progress?':'12 visits this month and a 4-day streak. Your squat volume is up 9% since November.'};
export const seedCoachChat = [['a','Hi there. I’m your coach. Ask me about today’s plan, food or recovery.']];
export const seedCalculator = { age: 25, gender: 5, weight: 70, height: 170, activity: 1.375, goal: 0 };
