import json, random
from pathlib import Path
r=random.Random(58)
# groups model and phoneme classification: curated words contrast; examples chosen for General British.
sets={
7:('cat','cup','/æ/ et /ʌ/','apple cat bag hat map jam tap cap bat rat mat pan fan van ham','cup cut sun bus duck fun run mud hut nut rub tub luck pup gum'),
8:('sheep','ship','/iː/ et /ɪ/','sheep feet green tree bee sea tea key see leaf seat heel peel week beach','ship fish fit sit bit lip tip pin bin fin kit lid hill pill fill'),
9:('pen','ten','/p/ et /t/ en début de mot','pen pig pop pet pan pin pot pat pie put pack park peach pear pink','ten tin tap top tip tea toy tie tail team tall told tent town tiger'),
10:('hat','at','/h/ initial ou voyelle initiale','hat hen hot hop hand hill home house horse head hair heart happy honey hip','at egg ice old eye eat ear arm ant owl ape air oak oil ink'),
11:('three','tree','/θ/ et /t/ en début de mot','three think thank thin thick thought Thursday thumb thunder thorn thigh throw throat theme thirsty','tree tin tick team ten tear toe toy tie town table tiger toast top tap'),
12:('fish','cheese','/ʃ/ et /tʃ/ en début de mot (écoute aussi la fin de fish)','shop ship shoe sheep shell shark shed sheet shape short shirt shore shout show shake','cheese chair chicken chip chin chain choice chest cheap cheek chop chat chase child chalk'),
13:('chair','share','/tʃ/ et /ʃ/ en début de mot','chair cheese chicken chip chat chain chop chin chalk chest child cheap cheek cherry chocolate','share shoe shop ship sheep shell shark shed short shape sheet shake show shirt shout'),
14:('ring','rim','/ŋ/ et /m/ en fin de mot','ring king sing wing sing song long strong bang hang sang tongue lung bring spring','rim dim him Tim room broom boom zoom mum gum drum plum ham jam clam'),
15:('west','vest','/w/ et /v/ au début','west wet wait wake wall walk water window win wing well wheel wave way wood','vest vet van vine vote vase very voice view visit video violin village velvet veil'),
16:('right','light','/r/ et /l/ en début de mot','right red run rain ring road rock rope room rice rose race ride rabbit rug','light led luck lane link load lock low loom lice lace late lie lamb log'),
17:('ship','sheep','/ɪ/ et /iː/, puis /æ/ et /ʌ/','ship fish sit bit lip tip pin bin fin kit lid hill pill fill six','sheep feet green tree bee sea tea key see leaf seat heel peel week beach'),
}
# Repair typo duplicate/contrast references, all categories have 15 unique lexemes.
sets[14]=('ring','rim','/ŋ/ et /m/ en fin de mot','ring king sing wing song long strong bang hang sang tongue lung bring spring thing','rim dim him Tim room broom boom zoom mum gum drum plum ham jam clam')
sets[12]=('shop','cheese','/ʃ/ et /tʃ/ en début de mot (écoute aussi la fin de fish)','shop ship shoe sheep shell shark shed sheet shape short shirt shore shout show shake','cheese chair chicken chip chin chain choice chest cheap cheek chop chat chase child chalk')
labels=['Découvrir les sonorités anglaises','Écouter et reproduire un son','Distinguer deux sons différents','Reconnaître deux sons identiques','Découvrir l’alphabet anglais','Distinguer le nom et le son d’une lettre','Prononcer les voyelles courtes','Découvrir les voyelles longues','Prononcer les consonnes','Découvrir le son H','Découvrir les sons TH','Découvrir le son SH','Découvrir le son CH','Découvrir le son NG','Distinguer W et V','Distinguer les sons R et L','Distinguer les voyelles proches','Reconnaître les syllabes','Reconnaître les rimes','Découvrir l’accentuation des mots','Reproduire le rythme d’une phrase','Découvrir l’intonation des questions','Prononcer des mots courants','Prononcer des phrases simples','Écouter et répéter un dialogue','S’entraîner avec des comptines','Reconnaître un mot entendu','S’enregistrer et se réécouter']
models={1:['Hello!','Good morning!','Welcome to my school.','See you tomorrow!'],2:['apple','fish','three','chair','ring','water'],3:['ship','sheep','cat','cut','west','vest'],4:['hat','hat','right','right'],5:['A','B','C','D','E','F','G'],6:['A','apple','B','bag','C','cat'],18:['cat','apple','banana','elephant'],19:['cat','hat','ship','chip','light','night'],20:['apple','banana','teacher','today'],21:['I like red apples.','Put your bag on the chair.','We can jump and clap.','My little dog is sleeping.'],22:['Are you ready?','Where is my bag?','You are ready.','Can I play?'],23:['apple','cat','bag','hat','fish','shop','ship','shoe','three','think','thank','cheese','chair','chicken'],24:['I like apples.','This is my chair.','Can you help me, please?','The fish is in the water.'],25:['Hello! What is your name?','My name is Sam.','How are you today?','I am fine, thank you.','Would you like to play?','Yes, let us play!'],26:['Tap, tap, little feet. Clap your hands and take a seat.','One blue boat, two red kites. Look at stars on quiet nights.','Round red ball, roll to me. Count our jumps: one, two, three.','Little cat, big blue hat. Jump up high, then sit on the mat.'],27:['cat','dog','fish','apple','chair','book'],28:['Hello! My name is Sam.','I like red apples.','Can you repeat, please?','Goodbye! See you soon.']}
for i,(a,b,tip,la,lb) in sets.items():models[i]=[a,b]+(la.split()[:4])
models[12]=['fish','shop','ship','shoe','cheese']; models[13]=['cheese','chair','chicken','share']; models[11]=['three','think','thank','tree','this','that','mother','father','then'];models[7]=['apple','cat','bag','hat','cup','sit','bed','dog','book'];models[8]=['sheep','ship','car','door','moon','bird'];models[9]=['pen','ten','bag','dog','cat','goat','fish','sun','moon','nose'];models[17]=['ship','sheep','cat','cut','pull','pool','bed','bad']
pairs=[('ship','sheep'),('cat','cut'),('hat','at'),('three','tree'),('west','vest'),('right','light'),('chip','ship'),('thin','tin'),('fit','feet'),('bit','beat'),('sit','seat'),('pull','pool'),('full','fool'),('cap','cup'),('bat','but'),('pen','pan'),('bed','bad'),('fan','van'),('fine','vine'),('wine','vine'),('wet','vet'),('rip','lip'),('road','load'),('row','low'),('race','lace'),('ring','rim'),('song','sung'),('fin','thing'),('think','sink'),('chew','shoe'),('chair','share'),('chop','shop'),('she','see'),('shin','sin')]
syllables={1:'cat dog fish bird book chair hat ship tree pen bag cup lamp star desk fox duck sheep shoe ball cake train bus boat',2:'apple rabbit teacher window pencil table tiger monkey lemon carrot garden basket kitten puppy chicken flower carpet pocket picture music paper seven yellow happy',3:'banana elephant computer potato tomato umbrella holiday butterfly family animal strawberry dinosaur crocodile Saturday yesterday beautiful another together remember important September October December November'}
# Explicit primary stress in GB, unambiguous across usual pronunciations (not a spelling exercise).
stress={1:'apple teacher pencil window table tiger monkey lemon carrot garden basket kitten puppy chicken carpet pocket picture music paper seven yellow happy flower rabbit',2:'banana computer potato tomato umbrella together remember another about today tonight before behind above away begin below between around again arrive enjoy July thirteen',3:'understand seventeen nineteen twenty-three twenty-four twenty-five twenty-six twenty-seven twenty-eight twenty-nine thirty-three thirty-four'}
# Integer counts for syllables are avoiding words with common reduced variants.
syllables[2]=syllables[2].replace('flower ',''); syllables[3]=syllables[3].replace('family ','').replace('strawberry ','')
rhymes=[('cat','hat','dog'),('ship','chip','shop'),('light','night','late'),('cake','lake','look'),('bee','tree','boy'),('red','bed','bad'),('day','play','dog'),('moon','soon','sun'),('ball','wall','bell'),('blue','shoe','show'),('dog','log','leg'),('fox','box','fish'),('star','car','care'),('book','look','lock'),('pen','hen','pan'),('rain','train','run'),('boat','coat','cat'),('goat','boat','gate'),('mouse','house','horse'),('chair','bear','beer'),('kite','white','wait'),('nose','rose','rice'),('ring','sing','song'),('sock','rock','rack'),('toy','boy','bay'),('room','broom','ram'),('feet','seat','sit'),('green','queen','grain'),('face','race','rice'),('duck','luck','lock'),('go','snow','now'),('time','rhyme','room'),('fish','dish','dash'),('tail','mail','mill')]
words=[('cat','Chat'),('dog','Chien'),('apple','Pomme'),('chair','Chaise'),('book','Livre'),('fish','Poisson'),('tree','Arbre'),('hat','Chapeau'),('bag','Sac'),('shoe','Chaussure'),('pen','Stylo'),('cup','Tasse'),('bird','Oiseau'),('boat','Bateau'),('car','Voiture'),('bus','Bus'),('ball','Ballon'),('train','Train'),('cake','Gâteau'),('milk','Lait'),('bread','Pain'),('pear','Poire'),('rabbit','Lapin'),('lion','Lion'),('duck','Canard'),('horse','Cheval'),('monkey','Singe'),('tiger','Tigre'),('window','Fenêtre'),('door','Porte'),('table','Table'),('clock','Horloge'),('house','Maison'),('bed','Lit')]
# Four prompts reserved for training; three 10-item banks with disjoint target prompts per track.
def item(audio,options,correct,kind='audio',optionAudio=None):return dict(audio=audio,options=options,correct=correct,kind=kind,optionAudio=optionAudio or [])
def packs(pool):assert len(pool)>=30;return [pool[:10],pool[10:20],pool[20:30]]
def build(i,track):
 if i in (1,2,21,22,23,24,25,26,28):return None
 pool=[]
 if i in sets:
  a,b,tip,x,y=sets[i]; xs=x.split();ys=y.split(); combined=[(w,0) for w in xs]+[(w,1) for w in ys];r.shuffle(combined)
  for j,(w,k) in enumerate(combined):
   if track=='S': pool.append(item([w],['Son A','Son B'],k,'reference',[a,b]))
   else:
    good=(xs if k==0 else ys)[(j+5)%15];bad=(ys if k==0 else xs)[(j+7)%15]
    if good==w:good=(xs if k==0 else ys)[(j+6)%15]
    opts=[good,bad];r.shuffle(opts);pool.append(item([w],['Mot A','Mot B'],opts.index(good),'same-group',opts))
 elif i in (3,4):
  for j,(a,b) in enumerate(pairs):
   match=(j%2==0) if i==3 else (j%2==1);p=[a,a if match else b];
   if track=='A':p=[b,b if match else a]
   pool.append(item(p,['Identiques','Différents'],0 if match else 1,'pair'))
 elif i in (5,6):
  alpha='ABCDEFGHIJKLMNOPQRSTUVWXYZ'; ex=['apple','bag','cat','dog','egg','fish','goat','hat','ink','jam','kite','lion','moon','nose','orange','pen','queen','rabbit','sun','tree','umbrella','van','water','box','yellow','zebra']
  # Exclude X word-initial mismatch: box is a final /ks/. 26 letter aims + 8 spelling/name contextual prompts distinct.
  for j in range(34):
   k=j%26; name=alpha[k];word=ex[k]; phrase=j>=26
   if phrase: word=['ant','bird','cup','duck','ear','fan','go','hand'][k]
   if i==5:
    audio=[('Listen for the letter '+name) if phrase else ('The letter '+name)];opts=[name,alpha[(k+3)%26],alpha[(k+9)%26]]
    if track=='A':
     second=alpha[(k+5)%26]; audio=audio+[second]; name=name+' '+second;opts=[name,second+' '+alpha[k],alpha[(k+3)%26]+' '+second]
    r.shuffle(opts);pool.append(item(audio,opts,opts.index(name),'letter-sequence' if track=='A' else 'letter'))
   else:
    isletter=(j%2==0) if track=='S' else (j%2!=0);audio=[('Listen for the letter '+name if phrase else 'The letter '+name) if isletter else ('A word: '+word if phrase else word)]
    if track=='A': audio=['The letter '+name,word] if isletter else [word,'The letter '+name];pool.append(item(audio,['Premier','Second'],0 if isletter else 1,'letter-order'))
    else:pool.append(item(audio,['Nom de lettre','Mot exemple'],0 if isletter else 1,'letter-word'))
 elif i in (18,20):
  data=syllables if i==18 else stress;combined=[(w,k) for k,ws in data.items() for w in ws.split()];r.shuffle(combined)
  for j,(w,k) in enumerate(combined[:30]):
   if track=='A':
    candidates=[v for v,n in combined if v!=w and (n==k)==(j%2==0)];other=candidates[j%len(candidates)];pool.append(item([w,other],['Même','Différent'],0 if j%2==0 else 1,'compare-syllables' if i==18 else 'compare-stress'))
   else:pool.append(item([w],['1','2','3'],k-1,'syllables' if i==18 else 'stress'))
 elif i==19:
  for j,(a,b,c) in enumerate(rhymes):
   if track=='A':pool.append(item([a,b if j%2==0 else c],['Ils riment','Ils ne riment pas'],0 if j%2==0 else 1,'rhyme-pair'))
   else:
    opts=[b,c];r.shuffle(opts);pool.append(item([a],['Mot A','Mot B'],opts.index(b),'rhyme',opts))
 elif i==27:
  for j,(a,b) in enumerate(words):opts=[b,words[(j+7)%len(words)][1],words[(j+19)%len(words)][1]];r.shuffle(opts);pool.append(item([('Look! '+a+'. Can you find it?') if track=='A' else a],opts,opts.index(b),'meaning-context' if track=='A' else 'meaning'))
 assert len(pool)>=30,(i,len(pool))
 r.shuffle(pool);return packs(pool)
tips={1:'Écoute d’abord les mêmes idées dites en anglais. Pas besoin de lire ni de traduire.',2:'Écoute, ralentis si besoin puis répète sans chercher un accent parfait.',3:'Écoute les deux mots entièrement. Certaines voyelles changent le sens.',4:'Deux voix peuvent prononcer le même mot différemment : rapproche les sons, pas le volume.',5:'Le nom anglais d’une lettre n’est pas toujours celui que tu connais en français.',6:'La lettre a un nom ; dans un mot, elle représente un son qui peut changer.',18:'Tape une fois par syllabe prononcée, pas par lettre écrite.',19:'La fin sonore rime, même si les lettres ne se ressemblent pas.',20:'Écoute quelle syllabe est mise en relief, sans apprendre l’API.',21:'Écoute les mots importants et marque leur pulsation.',22:'Écoute une question et une affirmation ; l’intonation peut varier selon le sens.',23:'Écoute chaque mot puis dis-le dans une petite phrase.',24:'Écoute une phrase entière, répète-la sans séparer tous les mots.',25:'Écoute chaque tour, puis réponds avec une expression appropriée.',26:'Comptines parlées originales : écoute puis marque le rythme avec les mains.',27:'Écoute sans voir le mot anglais et choisis ce qu’il signifie.',28:'Choisis un modèle, répète, réécoute localement si tu le souhaites, puis efface.'}
for i,(a,b,tip,x,y) in sets.items():tips[i]='Écoute les mots repères : '+a+' et '+b+'. '+('Place le bout de la langue légèrement entre les dents pour le son de three. ' if i==11 else '')+'Référence adulte : '+tip+'.'
tips[7]+=' Entraînement élargi : voyelles brèves dans sit, bed, dog et book.';tips[8]+=' Écoute aussi car, door, moon et bird : autres voyelles longues britanniques.';tips[11]+=' Écoute aussi this, that et mother : le TH voisé /ð/.';tips[17]+=' Écoute aussi cat/cut, pull/pool et bed/bad.'
# Oral tasks for advanced track use a distinct phrase, interaction, or rhythm challenge rather than increased numbers.
adv={1:'Describe a picture and greet your partner.',2:'Listen and say your own short phrase.',21:'Put emphasis on a different word: I like BLUE kites.',22:'Ask a new question and answer it.',23:'Use two familiar words in a new sentence.',24:'Say a sentence about a picture without reading.',25:'Ask your partner a question, then respond naturally.',26:'Invent a new rhyme for the final line.',28:'Record a new short question and its answer, then delete it.'}
levels=[]
for i,name in enumerate(labels,1):
 for track in ('S','A'):
  levels.append(dict(id=f'058B-{i:02}-{track}',number=i,track=track,title=name,tip=tips[i],models=models[i],modelTask=('Écoute puis imite les modèles.' if track=='S' else adv.get(i,'Écoute et compare les sons dans de nouveaux mots. Explique ton choix à voix haute.')),prerequisites=[] if track=='S' else [f'058B-{i:02}-S'],banks=build(i,track),optional=track=='A'))
Path(__file__).resolve().with_name('data.js').write_text('/* MR-ANG-058B — original, curated listening and oral models. */\nwindow.MRANG058B_DATA='+json.dumps(levels,ensure_ascii=False,separators=(',',':'))+';\n')
