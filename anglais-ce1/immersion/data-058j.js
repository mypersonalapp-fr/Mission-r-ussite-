/* MR-ANG-058J. Original English texts, scenarios and exercises. No commercial recording or named tune. */
(function(root){'use strict';
const worlds=[
 {name:'Nursery Rhymes',fr:'Comptines et rythme',art:'img/en/paR_song.jpg',color:'#f9e6d5'},
 {name:'Music Studio',fr:'Chansons et accompagnements',art:'img/en/paR_music.jpg',color:'#e4ddfa'},
 {name:'Story World',fr:'Histoires à écouter',art:'img/nv/home/histoires.jpg',color:'#e6efd9'},
 {name:'Adventure Island',fr:'Aventures à embranchements',art:'img/en/tvL_map.jpg',color:'#d9eee9'},
 {name:'English Town',fr:'Missions dans la ville',art:'img/nv/home/culture.jpg',color:'#dbeaf8'},
 {name:'Little Theatre',fr:'Jeux de rôle',art:'img/en/paR_dance.jpg',color:'#fbe2e4'},
 {name:'English Detective',fr:'Énigmes et observation',art:'img/nv/home/logique.jpg',color:'#e8e4f6'},
 {name:'My Creative Studio',fr:'Créer et raconter',art:'img/en/toY_paint.jpg',color:'#f9ebcd'}
];
// title | two ORIGINAL lines | rhyme A | rhyme B | distractors | word heard | gesture | topic
const rhymeRows=[
 ['A tiny light','I see a kite, up in the night.','The little star is glowing bright.','kite','night','day','tree','star','Point up.','The night sky'],
 ['Puddles','I wear my boots in drops of rain.','I watch the water run down the drain.','rain','drain','snow','sun','boots','Jump twice.','Rainy weather'],
 ['A neat desk','My pencil rests beside my book.','I turn the page and take a look.','book','look','pen','desk','pencil','Open your book.','School'],
 ['The brown bear','A little bear sits on a chair.','I brush the leaves out of its hair.','bear','chair','dog','bed','leaves','Brush your hair.','A bear'],
 ['Garden seeds','A seed is resting down below.','With light and water, it will grow.','below','grow','wet','soil','seed','Pretend to plant a seed.','Plants'],
 ['The kitchen bell','I hear a bell, a gentle sound.','I put my spoon and cup down on the ground.','sound','ground','cup','bell','spoon','Put your hands down.','Kitchen sounds'],
 ['The blue boat','A paper boat begins to float.','It carries one small written note.','float','note','ship','water','boat','Move your hand like a boat.','A paper boat'],
 ['The little bee','A busy bee flies near a tree.','It finds a flower next to me.','bee','tree','bird','leaf','flower','Move your hands like wings.','A bee'],
 ['The red sock','I find my sock beside the clock.','I put it on and hear a knock.','sock','clock','shoe','time','sock','Touch your foot.','Getting dressed'],
 ['A quiet mouse','I spot a tiny, quiet mouse.','It finds a crumb inside the house.','mouse','house','cat','room','crumb','Walk very quietly.','A mouse'],
 ['My little drum','I tap my knee, then tap my thumb.','I make a beat upon my drum.','thumb','drum','hand','beat','drum','Tap your knee.','Making music'],
 ['A birthday card','I cut a star and fold a card.','I try again; it is not hard.','card','hard','paper','star','card','Fold your hands.','Making a card']
];
// ORIGINAL text, no claim of sung recording. Each has a newly composed short instrumental phrase.
const songRows=[
 ['Letter train',['Letters in a little line.','A and B are doing fine.','C comes next, then D can stay.','Read a letter every day.'],'Alphabet','Letters','Read a letter.','Letters','Numbers','Weather',[60,64,62,67,65,69,67,62,64,60,62,60]],
 ['Colour garden',['Paint the sky a gentle blue.','Choose a leaf of green for you.','Make a yellow sun today.','Red and purple join the play.'],'Colours','blue','Point to something blue.','Colours','Family','Animals',[62,65,69,67,64,65,62,69,71,67,65,62]],
 ['My family circle',['At our table, room for two.','I share a story here with you.','Sister smiles and brother waves.','Family kindness fills our days.'],'Family','sister','Wave to someone.','Family','Transport','School',[65,69,67,72,70,65,67,69,72,67,64,65]],
 ['Days on my calendar',['Monday starts a fresh new page.','Tuesday brings a game to play.','Wednesday, Thursday, Friday too.','At the weekend, time for you.'],'Days of the week','Monday','Point to a calendar.','Days','Colours','Food',[67,69,72,71,69,74,72,67,71,69,66,67]],
 ['Action steps',['Take one step and turn around.','Tap your toes against the ground.','Lift your hands and touch the sky.','Now sit down and wave goodbye.'],'Action verbs','turn','Turn around.','Actions','Numbers','Animals',[60,63,67,65,63,70,67,65,68,67,62,60]],
 ['Seasons in a year',['Spring brings flowers to the ground.','Summer sunlight shines around.','Autumn leaves are red and gold.','Winter mornings can be cold.'],'Seasons','winter','Pretend you are cold.','Seasons','Jobs','Clothes',[64,67,71,69,66,67,64,71,69,67,62,64]],
 ['Morning routine',['Wash your face and brush your teeth.','Put your shoes upon your feet.','Pack your bag and check the time.','School is waiting; you will be fine.'],'Daily routines','teeth','Pretend to brush your teeth.','Routines','Animals','Sports',[62,66,69,67,71,66,64,69,67,64,61,62]],
 ['Snack basket',['One red apple, two green pears.','Three small grapes to take upstairs.','Count your fruit and share with me.','Four friends sitting by a tree.'],'Numbers and fruit','pears','Show two fingers.','Fruit','Weather','House',[65,67,70,69,65,72,70,67,69,65,62,65]],
 ['The weather window',['Look outside and watch the rain.','Clouds are drifting past again.','When the sun comes shining through,','We can play beneath the blue.'],'Weather','clouds','Look out the window.','Weather','Music','Jobs',[69,72,76,74,71,72,69,76,74,71,67,69]],
 ['Animal band',['A duck can splash, a cat can creep.','A rabbit hops while others sleep.','A pony trots across the sand.','Each one joins our animal band.'],'Animals','rabbit','Pretend to hop.','Animals','Clothes','Days',[60,65,64,69,67,64,62,65,69,67,64,60]],
 ['School bag',['In my bag I keep a book.','Find a ruler, take a look.','Pencils, paper, ready to go.','There is so much more to know.'],'School supplies','ruler','Pretend to write.','School supplies','Food','Seasons',[62,67,65,69,72,67,65,64,67,65,61,62]],
 ['Feelings change',['Sometimes sad and sometimes glad.','A quiet breath can help a lot.','Tell a friend just how you feel.','Kind little words are something real.'],'Feelings','sad','Take a slow breath.','Feelings','Transport','Numbers',[64,69,67,72,71,69,64,67,71,69,66,64]]
];
// Each story has a cast, problem, ordered scenes, explicit resolution, inference for advanced.
const storyRows=[
 ['The Lost Puppy','img/en/anA_puppy.jpg','Mia','park','worried','The puppy is missing.','She follows paw prints to a bench.','Mia takes her puppy to the park.','The puppy runs behind a tree. Mia cannot see it.','Mia finds paw prints and follows them to a bench.','Why does Mia look at the ground?','Paw prints can show where the puppy went.','She wants to buy a bench.','She is looking for a book.'],
 ['The Magic Forest','img/en/hoU_garden.jpg','Leo','forest','surprised','The path is dark.','He follows the glowing flowers.','Leo walks into a forest of green trees.','The sun goes down and the path looks dark.','Three glowing flowers guide Leo safely home.','Why are the flowers useful?','Their light shows the way.','They make a loud noise.','They hide the path.'],
 ['A Trip to the Moon','img/voyage/fonds/galaxie.webp','Nora','space','excited','The moon rock is too heavy.','She takes a small sample.','Nora flies in a spaceship to the Moon.','She finds a rock that is too heavy to carry.','Nora collects a small piece and returns to the ship.','Why does Nora take only a small piece?','It is easier to carry.','The Moon is made of paper.','She needs a bigger rock.'],
 ['The Hidden Treasure','img/en/tvL_map.jpg','Sam','island','curious','The map is upside down.','He turns the map and finds the box.','Sam finds a map near the beach.','He walks the wrong way because the map is upside down.','Sam turns the map around and finds a box beneath a palm tree.','What helps Sam correct his mistake?','He changes the direction of the map.','He throws the map away.','He closes his eyes.'],
 ['My Dinosaur Friend','img/nv/home/histoires.jpg','Ella','garden','concerned','The dinosaur cannot reach its ball.','She moves the ball closer.','Ella meets a small dinosaur in the garden.','Its favourite ball rolls under a low bench.','Ella reaches under the bench and rolls the ball back.','Why does Ella help the dinosaur?','It cannot reach the ball by itself.','It wants a different garden.','It is looking for a pencil.'],
 ['The Magic Train','img/en/trA_train.jpg','Ben','station','disappointed','He misses his train.','He asks about the next train.','Ben arrives at the station with a small bag.','The train leaves before Ben can get on.','Ben asks the worker and waits for the next train.','Why does Ben ask the worker?','He needs to know when another train arrives.','He wants to drive the train.','He has lost his shoes.'],
 ['The Blue Umbrella','img/en/weA_rain.jpg','Ivy','street','concerned','Her friend has no umbrella.','She shares her umbrella.','Ivy walks home when it starts to rain.','She sees her friend standing without an umbrella.','Ivy shares her blue umbrella and they walk together.','Why do they walk close together?','They can both stay dry.','They want to catch a bus.','They are playing football.'],
 ['The Missing Page','img/en/scH_book.jpg','Max','library','confused','A page is missing from the book.','He asks the librarian for another copy.','Max chooses a story in the library.','One page is missing and the story makes no sense.','The librarian finds another copy. Max finishes the story.','Why does Max need another copy?','He cannot read the whole story.','He wants a shorter shelf.','He needs a new pencil.'],
 ['A Surprise Cake','img/en/foD_cake.jpg','Zoe','kitchen','happy','The cake needs a topping.','She adds small pieces of orange.','Zoe makes a small cake with her father.','They have no berries for the top.','Zoe cuts an orange into pieces and decorates the cake.','Why does Zoe use orange pieces?','They can replace the missing berries.','The cake is already burnt.','She wants to make soup.'],
 ['The Painted Kite','img/en/toY_paint.jpg','Finn','workshop','proud','The kite has a torn corner.','He repairs it with paper.','Finn paints a kite red and yellow.','A corner tears before he can fly it.','He fixes it with a piece of paper and flies it outside.','Why must Finn fix the kite first?','The torn corner may stop it flying well.','He wants to change the weather.','The kite is too heavy to paint.'],
 ['The Quiet Ball','img/en/toY_ball.jpg','Amy','playground','sorry','The ball rolls near a sleeping baby.','She picks it up quietly.','Amy plays with a ball near her family.','The ball rolls towards a sleeping baby.','Amy picks it up quietly and plays somewhere else.','Why does Amy move away?','She does not want to wake the baby.','She wants to lose the ball.','She is tired of the playground.'],
 ['A Seat for Everyone','img/en/hoU_sofa.jpg','Owen','living room','concerned','There is no seat left for a guest.','He brings a chair.','Owen welcomes a friend into the living room.','The sofa is full and the friend has nowhere to sit.','Owen brings a chair and everyone can sit together.','Why is the chair important?','It gives the guest a place to sit.','It makes the room darker.','It helps them cook dinner.']
];
// Locations: spoken request, target, plausible distractors, advanced multi-step request/choice.
const townRows=[
 ['School','img/en/scH_teacher.jpg','Open your book.','Open the book','Close the door','Put on a coat','Take a pencil, then open your book.','Pencil, then book','Book, then pencil','Coat, then door'],
 ['Supermarket','img/en/foD_orange.jpg','Put two oranges in your basket.','Two oranges','One apple','Three carrots','Buy two oranges and one carrot, not bread.','Two oranges and one carrot','One orange and two carrots','Two oranges and bread'],
 ['Bakery','img/en/foD_bread.jpg','May I have a loaf of bread, please?','A loaf of bread','A bottle of water','A toy train','Ask for bread and pay at the till.','Ask for bread, then pay','Pay, then ask for cake','Take bread without asking'],
 ['Restaurant','img/en/paR_pizza.jpg','I would like a small pizza, please.','Small pizza','Large sandwich','Orange juice','Order a pizza and ask for water, not juice.','Pizza and water','Pizza and juice','Sandwich and water'],
 ['Hospital','img/nv/rico.jpg','Tell the nurse: my arm hurts.','My arm hurts','I am hungry','I have a new hat','Say where it hurts and ask an adult for help.','My arm hurts. Can you help me?','I like my coat.','I can run fast.'],
 ['Train station','img/en/trA_train.jpg','Find platform two.','Platform 2','Platform 1','Exit','Go to platform two after you check the ticket.','Check ticket, then platform 2','Platform 2, then check ticket','Check ticket, then platform 1'],
 ['Library','img/en/scH_book.jpg','Choose a book about animals.','Animal book','Cookery book','Map','Choose an animal book and ask when to bring it back.','Animal book; when is it due?','Cookery book; how much?','Map; where is the zoo?'],
 ['Toy shop','img/en/toY_teddy.jpg','Find the teddy bear.','Teddy bear','Toy car','Ball','Find a teddy bear under ten pounds.','Teddy bear £8','Teddy bear £12','Ball £5'],
 ['Zoo','img/nv/home/culture.jpg','Look for the tall giraffe.','Giraffe','Penguin','Rabbit','Find the giraffe, then look for the small rabbit.','Giraffe, then rabbit','Rabbit, then giraffe','Penguin, then rabbit'],
 ['Park','img/en/scH_playground.jpg','Meet your friend by the swings.','Swings','Shop','Kitchen','Meet your friend at the swings after you get your coat.','Coat, then swings','Swings, then coat','Coat, then shop'],
 ['Cinema','img/nv/home/culture.jpg','Choose the film about a rocket.','Space film','Cooking film','Football film','Choose the space film that starts before six.','Space film at five','Space film at seven','Football film at five'],
 ['Airport','img/en/trA_airplane.jpg','Show your boarding pass.','Boarding pass','Shopping list','School book','Show your boarding pass and go to gate four.','Pass, then gate 4','Pass, then gate 2','School book, then gate 4'],
 ['Hotel','img/en/tvL_hotel.jpg','Ask for a room, please.','May I have a room, please?','I want a bus.','I need a pencil.','Ask for a room for two people and check the price.','A room for two; how much?','A room for one; how much?','A bus for two; how much?'],
 ['Museum','img/nv/home/culture.jpg','Find the picture of a boat.','Boat picture','Tree picture','Dog picture','Look at the boat picture, then tell the guide what you noticed.','A boat with a sail','A tree with red leaves','A dog with a ball'],
 ['Sports centre','img/en/toY_football.jpg','Get ready to play football.','Football','Pencil','Passport','Put on your trainers and bring a football.','Trainers and football','Coat and book','Trainers and tennis racket']
];
// Original branches: independent choices really lead to different second object/action.
const adventureRows=[
 ['The treasure island','img/en/tvL_map.jpg','Take the map to find your way.','Map','Key','Cup','Beach','Cave','The beach has a locked chest. Choose the key.','Key','Shell','Ball','The cave is dark. Take the torch.','Torch','Spoon','Hat'],
 ['The snowy cabin','img/en/tvL_mountain.jpg','Put on warm boots.','Boots','Sandals','Book','Cabin','Snow trail','The cabin needs light. Turn on the lamp.','Lamp','Plate','Boot','The trail is cold. Take a scarf.','Scarf','Swimsuit','Fork'],
 ['Across the river','img/en/trA_ship.jpg','Find something that floats.','Boat','Stone','Pencil','Bridge','Boat route','The bridge has a sign. Read the sign.','Sign','Ball','Shoe','The boat needs a paddle. Pick it up.','Paddle','Cup','Clock'],
 ['A trip to space','img/en/trA_airplane.jpg','Take your space helmet.','Helmet','Scarf','Spoon','Moon lab','Star window','The lab needs a notebook. Take one.','Notebook','Pear','Shoe','The window is dirty. Choose a cloth.','Cloth','Ball','Cake'],
 ['The garden mission','img/en/hoU_garden.jpg','Find the watering can.','Watering can','Football','Clock','Flower bed','Vegetable patch','The flowers need water. Water the soil.','Soil','Bench','Path','The carrots are ready. Choose a basket.','Basket','Book','Hat'],
 ['The lost teddy','img/en/toY_teddy.jpg','Find the teddy bear’s picture.','Picture','Train','Fork','Playground','Library','A child saw it by the swings. Look there.','Swings','Tree','Door','A librarian found a bag. Look inside it.','Bag','Shelf','Window'],
 ['The paper plane','img/en/trA_airplane.jpg','Choose a piece of paper.','Paper','Glass','Stone','Park','School','The park is windy. Hold the plane.','Plane','Bottle','Tree','The classroom needs a ruler. Take it.','Ruler','Shoe','Cake'],
 ['The little boat','img/en/trA_ship.jpg','Take the small life jacket.','Life jacket','Pencil','Plate','Harbour','Lake','At the harbour, find the rope.','Rope','Clock','Apple','On the lake, find the oar.','Oar','Book','Shoe'],
 ['The library quest','img/en/scH_book.jpg','Find the library card.','Library card','Hat','Bus','Story shelf','Map shelf','The story has a dragon. Choose the dragon book.','Dragon book','Cookbook','Map','The map shelf has a town map. Take it.','Town map','Pencil','Cake'],
 ['The birthday mission','img/en/paR_birthday.jpg','Take the birthday card.','Card','Sock','Ruler','Kitchen','Party room','The cake needs candles. Choose the candles.','Candles','Keys','Books','The room needs balloons. Choose balloons.','Balloons','Shoes','Spoons'],
 ['The animal rescue','img/en/anA_puppy.jpg','Take a bowl of water for the puppy.','Water bowl','Balloon','Clock','Garden','Porch','The puppy is behind a gate. Open the gate.','Gate','Cup','Table','The puppy is tired. Choose a blanket.','Blanket','Pencil','Plate'],
 ['The rainy walk','img/en/weA_rain.jpg','Pick up the umbrella.','Umbrella','Sunglasses','Plate','Bus stop','Bakery','Read the bus number. Choose the sign.','Sign','Cake','Lamp','Your bag is wet. Choose a towel.','Towel','Shoe','Ball']
];
// Role, first line, model response, second question, useful follow-up, adult rubric.
const theatreRows=[
 ['A new friend','img/en/faM_friend.jpg','Friend','Hello! What do you like doing?','I like drawing.','Would you like to draw with me?','Yes, please. Shall we draw a house?','Respond to a greeting and suggest an activity.'],
 ['At the toy shop','img/en/toY_teddy.jpg','Shopkeeper','Can I help you?','I would like a teddy bear, please.','Which colour would you like?','A brown one, please. How much is it?','Ask politely and add a question.'],
 ['The playground','img/en/scH_playground.jpg','Friend','Would you like to play?','Yes, I would.','What shall we play?','Let’s play hide and seek.','Accept or decline politely and suggest a game.'],
 ['A birthday surprise','img/en/paR_birthday.jpg','Guest','Happy birthday!','Thank you!','Can I help with the party?','Yes, please. Can you help with the balloons?','Thank someone and make a relevant request.'],
 ['At the station','img/en/trA_train.jpg','Station worker','Where would you like to go?','To London, please.','Do you have a ticket?','Yes, here it is. Which platform is it?','State a destination and ask for information.'],
 ['At the café','img/en/foD_cake.jpg','Waiter','What would you like?','A piece of cake, please.','Something to drink?','Water, please. Thank you.','Make two polite requests.'],
 ['At school','img/en/scH_teacher.jpg','Teacher','Can you open your book?','Yes, of course.','What page are we on?','Page five. Can you repeat the question, please?','Follow and clarify a classroom instruction.'],
 ['A lost object','img/en/toY_ball.jpg','Friend','What are you looking for?','My football.','Where did you play?','In the park. Can you help me look?','Describe what is missing and request help.'],
 ['The weather','img/en/weA_cloud.jpg','Friend','What is the weather like?','It is cloudy.','What shall we wear?','A coat. It might rain.','Describe weather and make a suggestion.'],
 ['A new book','img/en/scH_book.jpg','Librarian','What kind of story do you like?','I like animal stories.','Would you like this book?','Yes, please. When should I bring it back?','Talk about preferences and ask a question.'],
 ['At the airport','img/en/trA_airplane.jpg','Worker','May I see your boarding pass?','Here you are.','Do you know your gate?','No. Can you tell me where gate four is?','Respond and ask for directions.'],
 ['At the garden','img/en/hoU_garden.jpg','Gardener','What are you growing?','I am growing carrots.','What do plants need?','Water and sunlight. Can I water them?','Describe an activity and ask permission.']
];
// title, image, object, school clue, advanced clues, options; first is correct by construction.
const clueRows=[
 ['Find the missing teddy','img/en/toY_teddy.jpg','teddy bear','It is in the blue box.','It is not under the bed. It is not in the wardrobe. It is inside something blue.','In the blue box','Under the bed','In the wardrobe'],
 ['Find the red ball','img/en/toY_ball.jpg','ball','It is next to the tree.','It is outdoors. It is not by the swings. It is beside something with leaves.','Next to the tree','By the swings','Under the kitchen table'],
 ['Find the library book','img/en/scH_book.jpg','book','It is on the middle shelf.','It is not on the top shelf. It is above the bottom shelf.','On the middle shelf','On the top shelf','On the bottom shelf'],
 ['Find the umbrella','img/en/weA_rain.jpg','umbrella','It is behind the door.','It is inside the house. It is not by the window. It is hidden where the door opens.','Behind the door','By the window','Outside the house'],
 ['Find the train ticket','img/en/trA_train.jpg','ticket','It is in the small pocket.','It is not in the big bag. It is inside the coat, but not in the large pocket.','In the small pocket','In the large pocket','In the big bag'],
 ['Find the carrot','img/en/foD_carrot.jpg','carrot','It is in the orange basket.','It is not on the shelf. It is inside a basket. The basket is not green.','In the orange basket','In the green basket','On the shelf'],
 ['Find the missing map','img/en/tvL_map.jpg','map','It is on the desk.','It is inside the room. It is not under the chair. It is on a flat place where we write.','On the desk','Under the chair','Outside the room'],
 ['Find the puppy','img/en/anA_puppy.jpg','puppy','It is under the bench.','It is outside. It is not behind the tree. It is below a place to sit.','Under the bench','Behind the tree','Inside the kitchen'],
 ['Find the paintbrush','img/en/toY_paint.jpg','paintbrush','It is in the yellow cup.','It is inside a cup. It is not in the red cup. It is in a cup as yellow as the sun.','In the yellow cup','In the red cup','On the table'],
 ['Find the birthday card','img/en/paR_birthday.jpg','card','It is beside the cake.','It is in the party room. It is not beside the balloons. It is next to something we eat.','Beside the cake','Beside the balloons','Outside the party room'],
 ['Find the orange','img/en/foD_orange.jpg','orange','It is under the blue bowl.','It is on the kitchen table. It is not under the red bowl. It is hidden below the other bowl.','Under the blue bowl','Under the red bowl','In the garden'],
 ['Find the toy train','img/en/trA_train.jpg','train','It is between two boxes.','It is not inside a box. It is not on top of a box. There is a box on each side.','Between two boxes','Inside a box','On top of a box']
];
const creativeRows=[
 ['A rain rhyme','img/en/weA_rain.jpg','rain, train','Make two lines about rain.','A little train…','Create a new rhyme ending in two different rhyming words.'],
 ['A garden story','img/en/hoU_garden.jpg','seed, flower','Tell a story about planting a seed.','I found a seed…','Invent a problem, two events and a solution.'],
 ['A birthday chant','img/en/paR_birthday.jpg','cake, make','Write two short rhythmic lines for a birthday.','We can make…','Make a four-line chant with a repeated idea.'],
 ['My magic train','img/en/trA_train.jpg','train, station','Invent a journey on a magic train.','The train goes to…','Describe two stops and explain why you choose one.'],
 ['A tiny poem','img/en/foD_orange.jpg','sweet, eat','Create two lines about your favourite fruit.','I like…','Use two rhyming words and a surprising detail.'],
 ['The helpful puppy','img/en/anA_puppy.jpg','puppy, help','Tell a story about a helpful puppy.','The puppy sees…','Give the puppy a problem and explain how it helps.'],
 ['A moon adventure','img/en/trA_airplane.jpg','moon, star','Imagine a visit to space.','I see…','Invent a dialogue and an unexpected discovery.'],
 ['A little detective','img/nv/home/logique.jpg','under, behind','Make a riddle about a hidden toy.','It is under…','Give three clues, only one place should fit.'],
 ['A day in town','img/nv/home/culture.jpg','shop, park','Plan two places to visit.','First, I go to…','Create a route with three stops and a request in English.'],
 ['My weather song','img/en/weA_cloud.jpg','sky, fly','Write two lines about the weather.','I see the sky…','Create a chant with four lines and one action.'],
 ['A friendly scene','img/en/faM_friend.jpg','hello, play','Invent two lines of dialogue.','Hello! Do you…','Write a short conversation with a question and a reply.'],
 ['My story ending','img/nv/home/histoires.jpg','lost, found','Invent an ending to a lost-object story.','At last…','Tell how the character solves the problem and feels afterwards.']
];
const imageFor=(p,fb)=>p||fb;
const rhymes=rhymeRows.map((r,i)=>({id:'R'+(i+1),title:r[0],lines:r.slice(1,3),rhyme:r.slice(3,5),decoys:r.slice(5,7),word:r[7],gesture:r[8],topic:r[9],art:'img/en/paR_song.jpg',beats:[[1,0,1,1],[1,1,0,1],[1,0,0,1],[1,1,1,0]][i%4]}));
const songs=songRows.map((r,i)=>({id:'M'+(i+1),title:r[0],lines:r[1],topic:r[2],word:r[3],gesture:r[4],options:r.slice(5,8),notes:r[8],art:'img/en/paR_music.jpg',beats:[1,1,0,1]}));
const stories=storyRows.map((r,i)=>({id:'S'+(i+1),title:r[0],art:imageFor(r[1],'img/nv/home/histoires.jpg'),person:r[2],place:r[3],feeling:r[4],problem:r[5],solution:r[6],scenes:r.slice(7,10),infer:r[10],inference:r.slice(11,14)}));
const adventures=adventureRows.map((r,i)=>({id:'A'+(i+1),title:r[0],art:r[1],instruction:r[2],choices:r.slice(3,6),routes:[{name:r[6],instruction:r[8],choices:r.slice(9,12),ending:'You completed the '+r[6].toLowerCase()+' route!'},{name:r[7],instruction:r[12],choices:r.slice(13,16),ending:'You completed the '+r[7].toLowerCase()+' route!'}]}));
const towns=townRows.map((r,i)=>({id:'T'+(i+1),title:r[0],art:r[1],instruction:r[2],choices:r.slice(3,6),advanced:r[6],answers:r.slice(7,10)}));
const theatre=theatreRows.map((r,i)=>({id:'H'+(i+1),title:r[0],art:r[1],role:r[2],first:r[3],model:r[4],follow:r[5],reply:r[6],criteria:r[7]}));
const clues=clueRows.map((r,i)=>({id:'D'+(i+1),title:r[0],art:r[1],object:r[2],clue:r[3],advanced:r[4],choices:r.slice(5,8)}));
const creative=creativeRows.map((r,i)=>({id:'C'+(i+1),title:r[0],art:r[1],words:r[2],prompt:r[3],starter:r[4],advanced:r[5]}));
const libraries=[rhymes,songs,stories,adventures,towns,theatre,clues,creative];
// Mapping by pedagogical objective, not repeated question labels.
const refs=[
 [1,0,'Écouter une comptine','r-listen'],[2,0,'Reconnaître les mots','r-word'],[3,0,'Répéter une comptine','r-repeat'],[4,0,'Mémoriser une comptine','r-memory'],[5,0,'Reconnaître les rimes','r-rhyme'],[6,0,'Reproduire un rythme','r-beat'],[7,0,'Respecter l’intonation','r-tone'],[8,0,'Associer gestes et paroles','r-act'],
 [9,1,'Écouter une chanson','m-listen'],[10,1,'Identifier le thème','m-topic'],[11,1,'Comprendre un refrain','m-meaning'],[12,1,'Compléter les paroles','m-word'],[13,1,'Chanter avec accompagnement','m-sing'],[14,1,'Chanter sans modèle vocal','m-solo'],
 [15,2,'Écouter une histoire','s-listen'],[16,2,'Identifier les personnages','s-person'],[17,2,'Identifier les lieux','s-place'],[18,2,'Reconnaître les émotions','s-feeling'],[19,2,'Comprendre les actions','s-action'],[20,2,'Identifier le problème','s-problem'],[21,2,'Identifier la résolution','s-solution'],[22,2,'Remettre les événements en ordre','s-order'],[23,2,'Anticiper la suite','s-anticipate'],[24,2,'Reformuler une histoire','s-retell'],[25,2,'Raconter avec des images','s-picture'],[26,2,'Raconter sans modèle','s-free'],
 [27,5,'Jouer le rôle d’un personnage','h-role'],[28,5,'Participer à une scène','h-scene'],[29,3,'Choisir la suite d’une aventure','a-branch'],[30,4,'Comprendre une mission','t-understand'],[31,3,'Exécuter une mission','a-act'],[32,6,'Résoudre une énigme','d-clue'],[33,5,'Interagir avec un personnage','h-interact'],[34,4,'Comprendre un environnement','t-place'],[35,4,'Réutiliser le vocabulaire','t-vocab'],[36,4,'Réinvestir les structures','t-structure'],[37,4,'Comprendre sans traduction','t-english'],[38,7,'Inventer une comptine','c-rhyme'],[39,7,'Inventer une histoire','c-story'],[40,7,'Participer à un projet immersif','c-project']
];
const pad=n=>String(n).padStart(2,'0'),courses=refs.flatMap(([n,w,title,kind])=>['S','A'].map(track=>({id:'058J-'+pad(n)+'-'+track,number:n,world:w,title,kind,track,period:n<9?1:n<15?2:n<27?3:n<38?4:5})));
const modes={practice:[0,1],remedy:[2],bank0:[3,4,5],bank1:[6,7,8],bank2:[9,10,11]};
const supportFor=(course,phase,bank=0)=>{const a=libraries[course.world],idx=modes[phase==='test'?'bank'+bank:phase]||modes.practice,shift=(course.number-1+(course.track==='A'?3:0))%a.length;return idx.map(n=>a[(n+shift)%a.length])};
root.MRANG058J_DATA={worlds,libraries,courses,supportFor,refs,modes};
if(typeof module!=='undefined')module.exports=root.MRANG058J_DATA;
})(typeof window==='undefined'?globalThis:window);
