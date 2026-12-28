// Original A1 Movers practice material. Nothing here is copied from a past paper.
// word, picture, group, definition
export const words=[
 ['a kangaroo','🦘','animal','This animal has strong back legs and can jump a long way.'],
 ['a parrot','🦜','animal','This bird has lots of colours and can learn to say words.'],
 ['a dolphin','🐬','animal','This clever animal lives in the sea and loves to jump out of the water.'],
 ['a penguin','🐧','animal','This black and white bird can swim but it cannot fly.'],
 ['a rabbit','🐇','animal','This small animal has long ears and eats carrots.'],
 ['a bat','🦇','animal','This animal sleeps in the day and flies at night.'],
 ['a shark','🦈','animal','This big fish has lots of teeth.'],
 ['a snail','🐌','animal','This very slow animal carries its house on its back.'],
 ['a panda','🐼','animal','This black and white bear comes from China.'],
 ['a sandwich','🥪','food','You put cheese or meat between two pieces of bread to make this.'],
 ['soup','🍲','food','This is hot and you eat it from a bowl.'],
 ['cheese','🧀','food','This is often yellow. We make it from milk.'],
 ['a pancake','🥞','food','This is round and flat. You make it with eggs, milk and flour.'],
 ['noodles','🍜','food','These are long and thin. Lots of people eat them with vegetables.'],
 ['coffee','☕','drink','Grown-ups often drink this hot, brown drink in the morning.'],
 ['milk','🥛','drink','This white drink comes from cows.'],
 ['a doctor','👩‍⚕️','job','You go to see this person when you are ill.'],
 ['a farmer','👨‍🌾','job','This person has a lot of land and sometimes cows and sheep.'],
 ['a clown','🤡','job','This person wears funny clothes and makes people laugh.'],
 ['a cook','👨‍🍳','job','This person makes food in a big kitchen.'],
 ['a library','📚','place','You go here to read or to take books home for a few days.'],
 ['a hospital','🏥','place','Doctors and nurses work in this building.'],
 ['a market','🧺','place','People go here to buy fruit and vegetables outside.'],
 ['a cinema','🎬','place','You sit here in the dark and watch a film.'],
 ['an island','🏝️','place','There is water all around this place.'],
 ['a mountain','⛰️','place','This place is very high and sometimes has snow at the top.'],
 ['a rainbow','🌈','weather','You sometimes see this in the sky when it is sunny and raining. It has lots of colours.'],
 ['snow','❄️','weather','This is white and cold and it falls from the sky.'],
 ['the moon','🌙','weather','You can see this in the sky at night.'],
 ['a scarf','🧣','clothes','You wear this round your neck when it is cold.'],
 ['a coat','🧥','clothes','You put this on over your other clothes before you go outside in winter.'],
 ['a toothbrush','🪥','home','You use this to clean your teeth.'],
 ['a map','🗺️','home','This shows you where places are.'],
 ['a ticket','🎫','home','You buy this before you get on a train or a bus.'],
 ['a bus','🚌','transport','A lot of people can sit in this and the driver takes them to town.'],
 ['a helicopter','🚁','transport','This can fly and it can stay in one place in the sky.'],
 ['a ship','🚢','transport','This is very big and it carries people across the sea.']
].map(([word,art,group,clue])=>({word,art,group,clue}));

// A question or remark, the natural reply, two replies that do not fit.
export const replies=[
 ['Would you like to come to the cinema with us?','Yes, please. That’s a great idea!',['Yes, I went last week.','No, it isn’t a cinema.']],
 ['What was the weather like yesterday?','It was wet and windy.',['I like sunny days best.','It’s going to the park.']],
 ['How often do you go swimming?','Twice a week, with my dad.',['For two hours.','In the big pool.']],
 ['Shall I help you with those bags?','Oh, thank you. They’re very heavy.',['Yes, you have got a bag.','No, they weren’t at home.']],
 ['Whose is this blue scarf?','I think it’s Vicky’s.',['It’s very cold outside.','She’s wearing a hat.']],
 ['What did you do at the weekend?','I visited my cousins on their farm.',['I’m going to school now.','On Saturday and Sunday.']],
 ['What’s the matter, Peter?','I’ve got a stomach-ache.',['It’s Peter’s book.','I’m ten years old.']],
 ['Where did you find your glasses?','They were under the sofa.',['I need them to read.','They are new and black.']],
 ['Can your sister ride a bike?','Yes, but only slowly.',['Yes, she’s got a red one.','No, she isn’t my bike.']],
 ['Which cake would you like?','The one with the strawberries, please.',['I had some cake yesterday.','At the baker’s shop.']],
 ['Why are you wearing a coat?','Because I’m cold.',['It’s in the cupboard.','Yes, it’s a brown one.']],
 ['Is your new teacher nice?','Yes, she’s very funny.',['She teaches in a school.','No, he’s got a new one.']],
 ['Do you want to play a game?','OK. Which one?',['I played football well.','Yes, it’s a game.']],
 ['How did you come to school today?','I came by bus.',['At eight o’clock.','I go home at four.']],
 ['Who’s that man with the beard?','That’s my uncle.',['He’s got a long one.','Yes, he is a man.']],
 ['I’ve got a bad headache.','Oh dear! Why don’t you lie down?',['Well done! That’s great.','Yes, it’s on your head.']]
];
// Short stories. Words in [brackets] become gaps; every gap has its own picture.
export const stories=[
 {title:'Lily finds a new friend',wrong:['Lily goes to the shop','Lily’s bad day at school'],text:'Lily lives near a small [forest]. Last Sunday she put on her [boots] and went for a walk with her dad. It was cold, and they could see [snow] on the trees. Suddenly Lily heard a noise. A little [dog] was sitting behind a rock. It was hungry, so Dad gave it half of his [sandwich]. The animal was very happy and walked home with them.',art:{forest:'🌲',boots:'🥾',snow:'❄️',dog:'🐕',sandwich:'🥪'},other:[['moon','🌙'],['guitar','🎸'],['bus','🚌']]},
 {title:'A surprise for Grandpa',wrong:['Grandpa goes to the hospital','How to paint a wall'],text:'Grandpa’s birthday was on Friday. Jack wanted to make a big chocolate [cake], but there weren’t any [eggs] in the kitchen. He took his [bike] and went to the market. When he came back, his sister was painting a [picture] of Grandpa on his boat. In the evening the family sang and Jack played his [guitar]. “This is my best birthday!” said Grandpa.',art:{cake:'🎂',eggs:'🥚',bike:'🚲',picture:'🖼️',guitar:'🎸'},other:[['snow','❄️'],['parrot','🦜'],['coat','🧥']]},
 {title:'The day it rained at the beach',wrong:['The biggest fish in the sea','Paul learns to cook'],text:'Paul’s family drove to the beach on Saturday. The [sun] was hot and Paul built a castle in the sand. Then he looked up and saw a big black [cloud]. It started to rain! They ran to a small café and drank hot [milk]. After an hour the rain stopped and there was a beautiful [rainbow] over the sea. Paul took a [photo] of it for his teacher.',art:{sun:'☀️',cloud:'☁️',milk:'🥛',rainbow:'🌈',photo:'📷'},other:[['tiger','🐅'],['boots','🥾'],['bus','🚌']]}
];
// Factual texts: [right|wrong|wrong] marks each choice of word.
export const facts=[
 {title:'Dolphins',art:'🐬',text:'Dolphins live in the sea, but they are not fish. They must come up to the top of the water [because|but|or] they need air. Dolphins are very clever [animals|animal|animal’s]. They can [swim|swims|swimming] fast and they love jumping. A mother dolphin looks [after|for|at] her baby for a long time. Dolphins often live in big groups and talk to [each|every|all] other with funny sounds.'},
 {title:'Bats',art:'🦇',text:'Some people are afraid of bats, but most bats are small and they [don’t|doesn’t|aren’t] hurt people. Bats sleep in the day and wake up [at|on|in] night. They are the only animals with hair [that|who|what] can really fly. Lots of bats eat insects, and some eat [fruit|fruits’|fruity]. When they sleep, their feet are at the top and their heads are at [the|a|an] bottom.'},
 {title:'Pandas',art:'🐼',text:'Pandas are big black and white bears. They live in the mountains of China, [where|who|when] it is often cold and wet. A panda eats for about twelve hours [every|all|some] day. Its favourite food is bamboo. Baby pandas are very small [when|than|so] they are born, and they are pink, not black and white! Pandas are good at [climbing|climb|climbs] trees. There are not [many|much|any more than] pandas in the world, so people help to look after them.'},
 {title:'Rain',art:'🌧️',text:'Rain comes from clouds. When the sun is hot, some water from rivers and seas goes up [into|out|under] the sky. We cannot see [it|them|him], but it makes clouds. When a cloud has a lot of water in it, the water [falls|fall|falling] down again. Plants, animals and people all [need|needs|needing] rain. In some places it rains every day, but in [others|other|another one] it only rains once a year.'}
];
// Three pictures for a story, then sentences to finish with one to three words.
export const tales=[
 {title:'The kite',place:'park',lines:[
  ['On Sunday, Ben and his sister Sally went to the park. Ben had a new yellow kite. Sally took her dog, Coco. It was very windy, and the kite flew high in the sky.',[
   ['Ben and Sally went to the park on ____.',['Sunday']],['Ben’s new kite was ____.',['yellow']],['The name of Sally’s dog was ____.',['Coco']]]],
  ['Suddenly the wind took the kite. It stopped in the top of a tall tree. “Oh no!” said Ben. “I can’t climb that tree.” Coco ran round and round the tree and barked loudly.',[
   ['The kite stopped in a ____.',['tall tree','tree']],['Ben couldn’t ____ the tree.',['climb']]]],
  ['A tall woman heard Coco. She had a long ladder because she worked in the park. She climbed up and got the kite. Ben said thank you and gave her some of his chocolate.',[
   ['The woman worked ____.',['in the park','at the park']],['Ben gave the woman some ____.',['chocolate','of his chocolate']]]]]},
 {title:'The lost bag',place:'beach',lines:[
  ['Last Tuesday, Daisy went to the beach with her grandmother. Daisy carried a blue bag. In the bag there were two sandwiches, a towel and her favourite comic.',[
   ['Daisy went to the beach with her ____.',['grandmother','grandma']],['Daisy’s bag was ____.',['blue']],['There were two ____ in the bag.',['sandwiches']]]],
  ['They swam in the sea for an hour. When they came back, the bag wasn’t there. “Where is it?” asked Daisy. She was very sad because she was hungry too.',[
   ['They swam for ____.',['an hour','one hour','1 hour']],['When they came back, Daisy couldn’t see the ____.',['bag','blue bag']]]],
  ['Then Grandma laughed. “Look at that sandcastle!” she said. A little boy was making a big castle, and the bag was behind it. The boy gave it back, and Daisy gave him a sandwich.',[
   ['The bag was behind a ____.',['sandcastle','big castle','castle','big sandcastle']],['Daisy gave the boy ____.',['a sandwich','sandwich','one sandwich']]]]]},
 {title:'A visitor on the farm',place:'farm',lines:[
  ['Jack lives on a farm with his parents. One Monday morning he went outside to feed the chickens. It was cold, so he wore his red scarf.',[
   ['Jack lives on ____.',['a farm']],['Jack went outside to feed the ____.',['chickens']],['Jack’s scarf was ____.',['red']]]],
  ['Next to the fence he saw a small brown dog. It was wet and very thin. Jack ran to the kitchen and came back with some meat and a bowl of water.',[
   ['Jack saw the dog next to the ____.',['fence']],['Jack gave the dog some water and some ____.',['meat']]]],
  ['In the afternoon an old man drove to the farm. “That’s my dog, Rocky!” he said. “He ran away two days ago.” He was so happy that he gave Jack a big basket of apples.',[
   ['The old man’s dog was called ____.',['Rocky']],['Jack got a basket of ____.',['apples']]]]]},
 {title:'The school play',place:'school',lines:[
  ['Vicky’s class wanted to do a play for their parents. Vicky was the queen and Paul was a clown. They practised every Thursday after school.',[
   ['Vicky’s class did a play for ____.',['their parents','parents']],['In the play, Paul was a ____.',['clown']],['They practised every ____.',['Thursday']]]],
  ['On the day of the play, Paul couldn’t find his funny hat. He looked in the cupboard and behind the door, but it wasn’t there. He started to cry.',[
   ['Paul lost his ____.',['hat','funny hat']],['Paul looked behind the ____.',['door']]]],
  ['Vicky had an idea. She took a big orange bowl from the kitchen and put it on Paul’s head. Everyone laughed and laughed. It was the best clown hat in the world!',[
   ['Vicky put ____ on Paul’s head.',['a bowl','a big bowl','an orange bowl','a big orange bowl']],['The bowl was ____.',['orange']]]]]}
];
// Listening part 2: a form with five gaps. {a|b|c} is chosen at random.
export const forms=[
 {title:'A visit to the farm',rows:[
  ['Name of farm',['Green','River','Apple','Star'],v=>[['Girl','What’s the name of the farm?'],['Man',`It’s ${v} Farm. You spell that ${spell(v)}.`]]],
  ['Go by',['bus','train','bike'],v=>[['Girl','How can we go there? By car?'],['Man',`No, there’s no car park. You have to go by ${v}.`]]],
  ['How many horses',['12','15','18','20'],v=>[['Girl','Are there lots of horses?'],['Man',`Yes! There are ${count(v)} horses.`]]],
  ['Buy in the shop',['cheese','eggs','honey'],v=>[['Girl','Is there a shop?'],['Man',`Yes, it’s very small. It only sells ${v}.`]]],
  ['Day to come',['Monday','Thursday','Saturday'],v=>[['Girl','Can we come on Sunday?'],['Man',`Sorry, not on Sunday. Can you come on ${v}?`],['Girl',`${v}? Yes, that’s fine.`]]]]},
 {title:'The new sports club',rows:[
  ['Teacher’s name',['Mr Hill','Mr Stone','Mr King','Mr Wood'],v=>[['Boy','Who’s the sports teacher?'],['Woman',`His name is ${v.replace('Mr','Mister')}. That’s ${spell(v.slice(3))}.`]]],
  ['Sport on Wednesday',['tennis','basketball','hockey'],v=>[['Boy','Do we play football on Wednesday?'],['Woman',`No, that’s on Friday. On Wednesday you play ${v}.`]]],
  ['Number of children',['14','16','19'],v=>[['Boy','How many children are in the club?'],['Woman',`Last year there were ten, but now there are ${count(v)}.`]]],
  ['Bring some',['water','fruit','money'],v=>[['Boy','What do I need to bring?'],['Woman',`We have got balls and towels. Please bring some ${v}.`]]],
  ['Place',['park','school','beach'],v=>[['Boy','Where is the club?'],['Woman',`It’s usually in the sports centre, but this month it’s at the ${v}.`]]]]},
 {title:'Lost and found',rows:[
  ['Lost thing',['camera','jacket','phone'],v=>[['Man','Good morning. Can I help you?'],['Girl',`Yes, please. I can’t find my ${v}.`]]],
  ['Colour',['purple','grey','orange'],v=>[['Man','Is it black?'],['Girl',`No, it isn’t. It’s ${v}.`]]],
  ['Lost on the',['bus','train','beach'],v=>[['Man','Where did you lose it? At school?'],['Girl',`No. I had it at school. I think I lost it on the ${v}.`]]],
  ['Girl’s family name',['Brown','Wells','Black','Young'],v=>[['Man','And what’s your family name?'],['Girl',`It’s ${v}. ${spell(v)}.`]]],
  ['House number',['23','45','68'],v=>[['Man','Where do you live?'],['Girl',`At number ${count(v)}, Park Road.`]]]]}
];
function spell(v){return v.toUpperCase().split('').join(', ');}
function count(v){
 const small=['ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],tens=['','','twenty','thirty','forty','fifty','sixty'];
 return v<20?small[v-10]:tens[+v[0]]+(+v[1]?'-'+['','one','two','three','four','five','six','seven','eight','nine'][+v[1]]:'');
}
// Listening part 3: who did what. Text says one thing first, then the truth.
export const outings=[
 {who:['Uncle Jim','Aunt Kim','Tom','Grandma','Cousin Zoe'],ask:'Where did each person go last week?',places:[
  ['the zoo','🦁'],['the cinema','🎬'],['the market','🧺'],['the swimming pool','🏊'],['the beach','🏖️'],['the library','📚']]}
];
export const outingLines=[
 (n,a,b)=>[['Boy',`Did ${n} go to ${b} last week?`],['Woman',`No, that was a month ago. Last week ${n} went to ${a}.`]],
 (n,a,b)=>[['Boy',`What about ${n}?`],['Woman',`${n} wanted to go to ${b}, but it was too far. So ${n} went to ${a}.`]],
 (n,a)=>[['Boy',`And where did ${n} go?`],['Woman',`To ${a}. ${n} loved it!`]]
];
// Listening part 4: [question, right, wrong, wrong, dialogue]; each choice is [word, picture].
export const ticks=[
 ['What did Clare have for lunch?',['noodles','🍜'],['a burger','🍔'],['soup','🍲'],[['Man','Did you have soup for lunch, Clare?'],['Girl','No, I had that yesterday. Today I had noodles.'],['Man','I had a burger!']]],
 ['What’s the weather like now?',['windy','🌬️'],['sunny','☀️'],['snowy','❄️'],[['Boy','It was sunny this morning. Can we go out?'],['Woman','Take your coat. It’s very windy now.'],['Boy','But there’s no snow!']]],
 ['How did Jack get to school today?',['by bike','🚲'],['by bus','🚌'],['by car','🚗'],[['Woman','Did you miss the bus, Jack?'],['Boy','Yes, and Dad’s car is broken.'],['Woman','So did you walk?'],['Boy','No, I rode my bike.']]],
 ['What is Sally’s favourite animal?',['a parrot','🦜'],['a lion','🦁'],['a monkey','🐒'],[['Man','Did you like the lions at the zoo, Sally?'],['Girl','They were OK. And the monkeys were funny.'],['Girl','But I like the parrots best!']]],
 ['What must Peter do first?',['wash the plates','🍽️'],['do his homework','📝'],['feed the cat','🐈'],[['Boy','Mum, can I play now?'],['Woman','No. You must wash the plates first.'],['Boy','And then my homework?'],['Woman','Yes. I gave the cat its food.']]],
 ['Which is Lily’s grandpa?',['the man with a beard','🧔'],['the man with a hat','🤠'],['the man with glasses','🤓'],[['Boy','Is your grandpa the man with the hat?'],['Girl','No. That’s my uncle.'],['Boy','Oh, does he wear glasses?'],['Girl','No, he doesn’t. He’s got a big beard.']]],
 ['What did Paul buy?',['a scarf','🧣'],['a hat','🧢'],['a coat','🧥'],[['Woman','Did you find a new coat, Paul?'],['Man','They were too expensive. And the hats were too small.'],['Man','So I bought this nice scarf.']]],
 ['Where is Vicky’s phone?',['in the kitchen','🍳'],['in the bathroom','🛁'],['in the bedroom','🛏️'],[['Girl','Dad, I can’t find my phone. It isn’t in my bedroom.'],['Man','You had it in the bathroom this morning.'],['Girl','Yes, but then I had breakfast. Oh, here it is, next to the eggs!']]],
 ['What did they see on the mountain?',['a rainbow','🌈'],['a waterfall','🏞️'],['a bear','🐻'],[['Man','Did you see any bears on the mountain?'],['Girl','No! And we couldn’t find the waterfall.'],['Girl','But we saw a beautiful rainbow.']]],
 ['What’s the matter with Fred?',['He’s got toothache.','🦷'],['He’s got a cold.','🤧'],['He’s hurt his foot.','🦶'],[['Woman','Fred isn’t playing football. Has he hurt his foot?'],['Boy','No, he’s got toothache.'],['Woman','Oh dear. I thought he had a cold.']]]
];
export const oddSets=[
 [['a doctor','👩‍⚕️'],['a farmer','👨‍🌾'],['a cook','👨‍🍳'],['a coat','🧥'],'They are jobs. A coat is clothes.',['You can wear them.','You can eat them.']],
 [['a bus','🚌'],['a train','🚆'],['a ship','🚢'],['a bowl','🥣'],'People can travel in them. You can’t travel in a bowl.',['They all live in the sea.','They are all animals.']],
 [['a parrot','🦜'],['a bat','🦇'],['a bee','🐝'],['a snail','🐌'],'They can fly. A snail can’t fly.',['They are all very slow.','They all live in the sea.']],
 [['cheese','🧀'],['bread','🍞'],['an egg','🥚'],['coffee','☕'],'You eat them. You drink coffee.',['They are all hot drinks.','You can wear them.']],
 [['snow','❄️'],['rain','🌧️'],['wind','🌬️'],['a library','📚'],'They are kinds of weather. A library is a place.',['They are places to read.','They are kinds of food.']],
 [['a guitar','🎸'],['a piano','🎹'],['a drum','🥁'],['a toothbrush','🪥'],'You play music with them. You clean your teeth with a toothbrush.',['You wash with them.','They are all very small.']],
 [['a shark','🦈'],['a dolphin','🐬'],['a whale','🐋'],['a kangaroo','🦘'],'They live in the sea. A kangaroo lives on land.',['They have got four legs.','They live on a farm.']],
 [['a scarf','🧣'],['a hat','🧢'],['socks','🧦'],['a map','🗺️'],'You wear them. You look at a map.',['They show you the way.','You can eat them.']]
];
export const questions=[
 ['Who do you sit next to in class?',['I sit next to …','He is … / She is …'],['I sit next to Minh.','He is very funny.']],
 ['Tell me about your best friend.',['name','what he or she looks like','what you do together'],['My best friend is called Lan.','She’s got long black hair.','We play badminton together.']],
 ['What do you do at the weekend?',['On Saturday I …','On Sunday I …','with my family'],['On Saturday I go swimming.','On Sunday I help my mum in the kitchen.','Sometimes we visit my grandparents.']],
 ['Tell me about your school.',['big or small','your favourite lesson','your teacher'],['My school is big.','My favourite lesson is English.','My teacher is kind.']],
 ['What did you do last Sunday?',['I went …','I played …','I ate …'],['I went to the park with my dad.','We played football.','Then we ate noodles.']],
 ['Tell me about your bedroom.',['There is …','There are …','colour'],['There is a bed and a desk.','There are lots of books.','My walls are blue.']],
 ['What do you like doing on holiday?',['I like …','with …','because …'],['I like swimming in the sea.','I go with my family.','I like it because it’s fun.']],
 ['What do you eat for breakfast?',['I have …','drink','favourite'],['I have bread and eggs.','I drink milk.','My favourite breakfast is noodles.']]
];
