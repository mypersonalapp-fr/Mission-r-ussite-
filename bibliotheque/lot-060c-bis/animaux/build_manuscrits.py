from pathlib import Path
import json,re
BASE=Path(__file__).parent
REL='bibliotheque/lot-060c-bis/animaux/'
def character(n,name,bible):
 return {'id':f'MR-PERS-{n:03}','name':name,'bible':bible}
def chapters(seq):
 return [{'id':f'ch{i+1:02}','title':title,'paragraphs':[p.strip() for p in text.strip().split('\n\n') if p.strip()]} for i,(title,text) in enumerate(seq)]
def q(ch,question,options,answer):return dict(chapterId=f'ch{ch:02}',question=question,options=options,answer=answer)
def book(num,title,level,ages,synopsis,tags,chars,chapters_,qs,reflect,vocab,cover_alt,interior_alt,scene_ch=2,minutes=(2,4)):
 slug=f'AN-{num:03}'
 return {
  'id':f'MR-LIV-{10+num:03}','editorialId':slug,'collectionId':'animaux','seriesId':'gardiens-savane','series':'Les Gardiens de la savane','volume':num,'title':title,'language':'fr','status':'editorial_review','version':1,'original':True,'level':level,'minAge':ages[0],'maxAge':ages[1],
  'kind':'illustrated' if level<=3 else 'short-story','plannedChapters':len(chapters_),'plannedIllustrations':1,'minutesMin':minutes[0],'minutesMax':minutes[1],'audioStatus':'planned','tags':tags,'synopsis':synopsis,'structure':'Récit de fiction animalière original, découverte et difficulté, action raisonnée et dénouement complet. Animaux imaginés pouvant parler ; ce ne sont pas des documentaires.','vocabularyNotes':vocab,
  'cover':{'src':REL+slug+'/couverture.webp','alt':cover_alt,'original':True,'rights':'Illustration originale générée pour Mission Réussite, 30 décembre 2026.'},
  'illustrations':[{'chapterId':f'ch{scene_ch:02}','src':REL+slug+'/illustration.webp','alt':interior_alt,'rights':'Illustration originale générée pour Mission Réussite, 30 décembre 2026.','consistent':True}],
  'characters':chars,'chapters':chapters(chapters_),'review':{'language':True,'age':True,'charter':True,'originality':True,'narrative':True,'visual':True,'accessibility':False,'noCopy':True,'reviewer':'Relecture rédactionnelle assistée ; validation éditoriale Ashley requise','date':'2026-12-30'},'questions':qs,'reflection':reflect
 }
books=[]
books.append(book(1,'Le Petit Lion courageux',2,(6,8),'Un petit lion entend un bruit qui l’inquiète. Il découvre que le courage ne consiste pas à cacher sa peur, mais à demander de l’aide.',['Animaux','Savane','Courage','Prudence','Émotions'],[
character(41,'Tano','Lionceau au pelage doré, petite touffe sombre sur le front, grands yeux noisette. Curieux mais sensible.'),character(42,'Mère de Tano','Lionne adulte au pelage fauve clair, regard calme, attentive à son petit.')],[
('Le bruit dans l’herbe',"""Tano est un petit lion. Il dort près de sa mère, sous un arbre de la savane.

Tout à coup, les hautes herbes bougent. Tano entend un bruit.

Il a peur. Il voudrait courir et se cacher.

— Maman, écoute ! dit-il.

La lionne se lève. Tano reste près d’elle. Ensemble, ils regardent sans s’approcher.

Un gros insecte sort de l’herbe. Il s’envole."""),
('Un pas de plus',"""— Ce bruit me faisait peur, dit Tano.

Sa mère le rassure.

— Tu as bien fait de m’appeler.

Tano sourit. Il n’a pas besoin de faire semblant d’être fort.

Il rejoint sa mère au pied de l’arbre. Le soir arrive. Tano pose sa tête sur ses pattes.

Demain, il explorera de nouveau la savane avec elle.

Il a compris qu’être courageux, c’est avancer avec prudence, même quand on a peur.""")],[
q(1,'Où Tano dort-il ?',['Sous un arbre','Dans un bateau','Au sommet d’une montagne'],0),q(1,'Qui Tano appelle-t-il ?',['Un oiseau','Sa mère','Un éléphant'],1),q(2,'Que comprend Tano ?',['Il ne doit jamais avoir peur','Il doit partir seul','Il peut demander de l’aide'],2)],['Quand tu as peur, à qui peux-tu demander de l’aide ?','Peut-on être courageux et avoir peur en même temps ?'],'Savane : grande étendue herbeuse. Prudence : faire attention avant d’agir. Rassurer : aider quelqu’un à retrouver son calme.','Petit lion Tano doré, touffe sombre sur le front, doux regard noisette, près de sa mère lionne, dans les hautes herbes de la savane.','Tano, près de sa mère, regarde un insecte qui s’envole au-dessus de l’herbe, lumière du soir.',1,(2,4)))
books.append(book(2,'L’Éléphant qui protégeait les siens',3,(7,9),'Milo voudrait arriver le premier au point d’eau. Quand sa petite sœur éprouve une difficulté, il comprend que protéger les autres, c’est aussi écouter, patienter et rester près du groupe.',['Animaux','Savane','Solidarité','Famille','Patience'],[
character(43,'Milo','Jeune éléphant gris bleuté, grandes oreilles rondes, petite marque de poussière brun clair au sommet du crâne.'),character(44,'Nala','Très jeune éléphante gris clair, oreilles plus petites, yeux sombres, marche près des adultes.'),character(45,'Amara','Éléphante adulte, la plus âgée du groupe, rides douces, grande silhouette et trompe longue.')],[
('Le chemin de l’eau',"""Le soleil monte dans le ciel. Milo marche avec sa famille. Amara, l’éléphante la plus âgée, connaît les chemins qui mènent à l’eau.

Milo a très soif. Il voudrait courir devant les autres.

— Je serai le premier à boire ! annonce-t-il.

Mais Amara lui demande de rester près du groupe. Nala, sa petite sœur, marche lentement. Ses pattes sont encore courtes.

Milo soupire. Il est impatient : il trouve que tout le monde avance trop doucement."""),
('Dans la boue',"""Au bord du point d’eau, la terre est humide. Nala pose une patte dans la boue et glisse un peu. Elle s’immobilise, surprise.

Milo voit sa sœur. Il pourrait aller boire, mais il se tourne vers elle.

— Amara, viens voir !

L’éléphante adulte s’approche. Elle guide Nala vers une partie du sol plus ferme. Milo reste à côté d’elles.

Nala reprend ses pas. Tous arrivent enfin au bord de l’eau.

Milo boit, puis il regarde les autres asperger doucement leurs pattes."""),
('Ensemble',"""Nala vient se placer près de son frère.

— Merci d’être resté avec moi, lui dit-elle.

Milo est content. Il n’est pas arrivé le premier, mais il a aidé sa sœur au bon moment.

Amara rassemble le groupe. Il est temps de rejoindre un endroit où les petits peuvent se reposer à l’ombre.

Milo adapte ses pas à ceux de Nala. Il lui montre un arbre dont les feuilles bougent avec le vent.

Il comprend enfin pourquoi Amara veille toujours à garder la famille réunie : quand chacun fait attention aux autres, tous peuvent avancer plus tranquillement.

Sur le chemin du retour, Milo ne cherche plus à dépasser les siens.""")],[
q(1,'Pourquoi Milo veut-il aller vite ?',['Il a soif','Il veut dormir','Il cherche un arbre'],0),q(2,'Que fait Milo lorsque Nala glisse ?',['Il l’abandonne','Il appelle Amara','Il traverse la rivière seul'],1),q(3,'Que comprend Milo ?',['Seul le premier compte','Il faut cacher les difficultés','Il est important d’attendre ceux qui ont besoin d’aide'],2),q(1,'Quel sentiment explique le soupir de Milo ?',['L’impatience','La joie','Le soulagement'],0),q(3,'Qu’est-ce qui a changé dans le comportement de Milo ?',['Il veut toujours boire en premier','Il adapte ses pas à ceux de Nala','Il refuse de rester avec sa famille'],1)],['Que peux-tu faire lorsqu’un camarade a besoin de plus de temps que toi ?','Est-ce facile d’attendre quand tu as très envie de faire quelque chose ? Pourquoi ?','Comment Milo a-t-il montré sa solidarité envers Nala ?'],'Troupeau : groupe d’animaux. Sol ferme : sol qui ne s’enfonce pas facilement. Solidarité : se soutenir et s’aider. Impatience : difficulté à attendre.','Milo, jeune éléphant gris bleuté à la petite marque poussiéreuse, sa petite sœur Nala gris clair et Amara, éléphante adulte, près d’un point d’eau.','Amara guide la petite Nala vers le sol ferme ; Milo reste près de sa sœur.',2,(4,7)))
books.append(book(3,'Le Retour des hirondelles',4,(7,10),'Après la mauvaise saison, Plume et Ciel reviennent vers le village où ils ont grandi. Leur ancien abri a changé. Ensemble, ils trouvent un nouveau lieu et apprennent à accueillir le changement.',['Animaux','Oiseaux','Migration','Espérance','Adaptation'],[
character(46,'Plume','Hirondelle rustique adulte au dos bleu sombre brillant, gorge rousse, ventre crème et longue queue fourchue. Le regard curieux.'),character(47,'Ciel','Hirondelle rustique adulte au dos bleu sombre, gorge rousse légèrement plus pâle, ventre crème et queue fourchue. Une petite plume blanche naturelle au bord d’une aile permet de la reconnaître.')],[
('Le départ vers le nord',"""Le matin est clair. Plume et Ciel, deux hirondelles rustiques, ont passé l’hiver en Afrique. Au printemps, les insectes redeviennent plus nombreux en Europe. Les deux oiseaux reprennent la route du village où ils sont nés : c’est la migration.

Plume, impatient, imagine déjà le vieux préau de la ferme. Sous son toit, il se rappelle avoir appris à voler.

— Nous y serons bientôt, s’enthousiasme-t-il.

Ciel observe les nuages. Le voyage est encore long. Ils doivent garder des forces, se nourrir et trouver des endroits paisibles pour se poser.

Les deux hirondelles avancent ensemble."""),
('L’orage',"""Un après-midi, le vent devient fort. De gros nuages gris cachent le soleil.

Plume vole plus vite. Il espère atteindre le village avant la nuit.

Mais Ciel lui fait signe. Plusieurs hirondelles ont trouvé un endroit protégé sous une corniche de pierre, à l’abri des fortes rafales.

— Nous pourrons repartir lorsque le temps sera meilleur, propose-t-elle.

Plume hésite. Chaque pause lui semble retarder son retour. Pourtant, il a les ailes fatiguées.

Il rejoint les autres.

Ils attendent que l’air redevienne calme. Au matin, le soleil revient et de petits insectes volent dans les champs. Les hirondelles se nourrissent avant de reprendre leur route.

Plume se sent mieux. La pause n’a pas effacé leur progression."""),
('Un toit différent',"""Enfin, Ciel aperçoit le clocher du village. Le ruisseau brille dans la vallée. Les fleurs sont revenues dans les jardins.

Plume fonce vers la ferme.

Mais le vieux préau a changé. Des planches neuves ont remplacé les anciennes, et l’emplacement de leur ancien nid n’existe plus. Plume ne sait pas ce qui est arrivé pendant l’hiver.

Plume tourne autour du bâtiment. Il est déçu.

— Ce n’est plus comme avant, dit-il.

Ciel regarde une autre partie de la ferme. Une grange ouverte, plus loin, possède une poutre abritée du vent. D’autres hirondelles y entrent et en sortent.

— Regardons d’ici. Nous trouverons peut-être un nouvel endroit.

Plume accepte. Ils volent vers la grange, puis se posent sur un fil pour observer les lieux.

Des insectes volettent près des champs voisins. L’endroit paraît paisible.

Plume remarque même une coupelle de terre humide près de la mare."""),
('Un nouveau printemps',"""Au fil des jours, les hirondelles apportent de petites boulettes de boue et quelques brins d’herbe. Elles bâtissent leur nouveau nid sous la poutre de la grange.

Le village leur est familier, mais elles découvrent des recoins qu’elles ne connaissaient pas.

Plume aime désormais la vue depuis cette nouvelle maison. Chaque matin, la lumière passe entre les planches et dessine de fines lignes dorées.

— Je pensais que revenir voulait dire retrouver exactement la même chose, confie-t-il à Ciel.

Elle lui répond que ce qu’ils connaissent peut changer, sans que leur voyage perde son sens.

Plume comprend : les souvenirs du vieux préau restent précieux. Le nouveau nid peut, lui aussi, devenir un beau souvenir.

Ensemble, ils regardent le printemps s’installer.""")],[
q(1,'Pourquoi Plume et Ciel reprennent-ils leur route ?',['Les jours deviennent doux au village','Ils cherchent une montagne','Ils veulent rester dans le vieux nid'],0),q(2,'Pourquoi Ciel propose-t-elle une pause ?',['Pour jouer','Pour se mettre à l’abri et se reposer','Pour oublier le village'],1),q(4,'Comment Plume réagit-il finalement au changement ?',['Il abandonne le village','Il refuse de construire','Il accepte un nouvel abri'],2),q(3,'Pourquoi les hirondelles cherchent-elles un autre endroit ?',['Elles ont perdu le chemin','L’ancien emplacement du nid a disparu','Elles ne savent plus voler'],1),q(1,'Pourquoi le printemps leur offre-t-il de meilleures conditions en Europe ?',['Parce que les insectes sont plus nombreux','Parce que la neige recouvre les nids','Parce qu’elles ne mangent plus'],0)],['Qu’est-ce qui t’a aidé à t’adapter à un changement ?','Pourquoi se reposer peut-il aider à atteindre un objectif ?','Quelles différences y a-t-il entre les comportements réels des hirondelles et les dialogues imaginés ?'],'Migration : déplacement saisonnier de certains animaux. Corniche : partie qui dépasse d’un mur. Poutre : pièce longue qui soutient un toit. Boulette : petite boule. Rafale : coup de vent soudain. Hirondelle rustique : oiseau migrateur qui se nourrit d’insectes.','Deux hirondelles rustiques, Plume à gorge rousse, Ciel à gorge un peu plus pâle et une petite plume blanche à l’aile, au-dessus d’un village printanier et de sa grange.','Les deux hirondelles observent la grange ouverte et ses poutres sûres, après avoir découvert que le vieux préau avait changé.',3,(6,9)))
books.append(book(4,'Le Dauphin perdu',3,(7,9),'Nino, un jeune dauphin, s’éloigne de son groupe en poursuivant des poissons. Il apprend à garder son calme et à retrouver les siens sans se précipiter.',['Animaux','Océans','Prudence','Entraide','Émotions'],[
character(48,'Nino','Jeune grand dauphin au dos gris ardoise et ventre gris pâle, petite tache naturelle gris clair sur la joue droite, museau court et doux regard.'),character(49,'Mère de Nino','Grand dauphin adulte au dos gris foncé, ventre clair, plus grande que Nino, nageoire dorsale légèrement courbée.')],[
('Le banc de poissons',"""Nino nage avec sa mère et plusieurs autres dauphins. Ils longent une côte tranquille. Tout autour, de petits poissons argentés brillent.

Nino aperçoit un banc de poissons, un groupe qui nage ensemble. Les poissons changent soudain de direction. Curieux, il les suit un peu trop longtemps.

Quand il se retourne, il ne voit plus sa mère.

Il s’arrête. La mer est vaste et il ne sait pas dans quelle direction nager.

Il entend au loin du bruit de bateaux. Il évite de s’en approcher et reste dans l’eau libre.

Sa curiosité lui a fait oublier une règle : rester près de son groupe."""),
('Un appel dans l’eau',"""Nino se sent inquiet. Il remonte respirer par son évent, l’ouverture située sur le dessus de sa tête, puis retourne sous l’eau.

Il lance des sifflements, des sons aigus qui peuvent servir à communiquer. Il attend et écoute.

Au loin, un son lui paraît familier. Il ne part pas au hasard : il avance prudemment dans la direction du son, en évitant les zones trop bruyantes.

Une silhouette grise apparaît. Puis une autre.

Nino reconnaît enfin sa mère. Elle a entendu ses appels et s’est rapprochée pour le retrouver.

Le petit dauphin nage aussitôt près d’elle. Il pousse un sifflement de soulagement."""),
('Le groupe retrouvé',"""Nino rejoint les autres dauphins. Il est heureux de les retrouver et de nager à nouveau près d’eux.

Il regarde les poissons nager de nouveau autour de lui. Cette fois, il ne s’éloigne pas pour les suivre.

Il sait que la mer offre beaucoup de choses à découvrir. Mais pour un jeune dauphin, il est important de rester près du groupe.

Nino est encore curieux. Il n’a pas perdu son envie d’explorer.

Il a simplement appris qu’une belle découverte est encore meilleure lorsque l’on peut la partager avec les siens.""")],[
q(1,'Pourquoi Nino s’éloigne-t-il ?',['Il suit des poissons','Il cherche un bateau','Il doit dormir'],0),q(2,'Comment Nino essaie-t-il de retrouver son groupe ?',['Il se précipite vers les bateaux','Il lance des sifflements et écoute','Il reste au fond sans respirer'],1),q(3,'Quelle règle décide-t-il de respecter ?',['Ne plus explorer','S’éloigner toujours','Rester près du groupe'],2),q(1,'Que désigne un banc de poissons ?',['Un groupe de poissons qui nagent ensemble','Un siège dans un bateau','Un seul très grand poisson'],0),q(2,'Par quelle ouverture Nino respire-t-il à la surface ?',['Ses nageoires','Son évent','Sa queue'],1),q(3,'Dans cette fiction, qu’est-ce que l’auteur imagine ?',['Le fait que les dauphins respirent de l’air','Le fait qu’ils émettent des sons','Les pensées précises de Nino'],2)],['Quand tu te sens perdu, pourquoi est-il utile de garder ton calme et de demander de l’aide ?','Quelle différence fais-tu entre ce que l’on sait des vrais dauphins et les sentiments imaginés de Nino ?'],'Banc de poissons : groupe de poissons qui nagent ensemble. Sifflement : son aigu. Évent : ouverture sur le dessus de la tête du dauphin par laquelle il respire. Silhouette : forme générale. Soulagement : sentiment quand une inquiétude diminue.','Nino, jeune dauphin gris ardoise avec petite marque grise claire sur la joue droite, nage dans une mer bleue près de poissons argentés.','Le jeune Nino retrouve sa mère, plus grande, dans l’eau libre ; deux silhouettes de dauphins se rejoignent.',2,(4,7)))
books.append(book(5,'La Grande Migration',5,(8,11),'Kito, un jeune gnou, découvre son premier grand déplacement avec le troupeau. La chaleur, la poussière et les imprévus mettent sa patience à l’épreuve. Il comprend pourquoi les plus expérimentés choisissent de protéger le groupe plutôt que de courir vers l’inconnu.',['Animaux','Savane','Nature','Persévérance','Solidarité','Prudence'],[
character(50,'Kito','Jeune gnou bleu au pelage gris brun, petite crinière noire, cornes courtes courbées et museau foncé. Impatient de découvrir le monde.'),character(51,'Mère de Kito','Gnou femelle adulte au pelage gris brun, rayures discrètes sur le côté, cornes courbées plus longues, attentive à son petit.'),character(52,'Sana','Jeune femelle gnou au pelage brun gris plus chaud, touffe noire un peu ébouriffée. Persévérante, amie de Kito.'),character(53,'Boro','Gnou adulte robuste à la crinière noire longue, museau foncé, silhouette caractéristique, expérimenté.')],[
('Quand l’herbe devient sèche',"""Kito n’a jamais vu un paysage aussi grand que la savane de son enfance, dans la région du Serengeti, en Afrique de l’Est. Le matin, le ciel est limpide. Les longues herbes scintillent parfois de gouttes de rosée. Des milliers de gnous vivent dans la région, et des zèbres sont souvent proches d’eux.

Mais depuis plusieurs jours, le paysage change. Les herbes jaunissent. La poussière s’élève sous les sabots des animaux qui cherchent encore de quoi manger.

Kito entend sa mère parler avec les adultes du troupeau.

— Nous devons nous déplacer vers des terres plus vertes.

— Aussi loin que l’horizon ? demande Kito.

Sa mère lui explique que leur troupeau suit les ressources disponibles. Selon la saison et les pluies, certains endroits offrent de meilleures herbes et davantage d’eau. Les chemins et le rythme de la migration peuvent changer selon les conditions.

Kito regarde la plaine. Il est à la fois impatient et un peu inquiet. Il n’a jamais parcouru une si grande distance.

Sana, une jeune femelle gnou, vient se placer près de lui.

— Nous serons ensemble. Ce sera notre première grande migration !

Kito sourit. Le troupeau s’ébranle, et les deux amis avancent derrière les adultes."""),
('Des journées qui se ressemblent',"""Les premiers jours, Kito trouve le voyage passionnant. Il découvre des arbres qu’il n’avait jamais vus, des oiseaux aux grandes ailes et de vastes collines.

Mais peu à peu, ses pattes deviennent lourdes. La chaleur est parfois forte. Il voudrait que le paysage change plus vite.

Un après-midi, Kito voit des herbes verdoyantes au loin.

— Regardez ! Si nous courons, nous y serons avant les autres !

Sa mère lui demande de rester près d’elle. Boro, un gnou adulte, ralentit le pas et observe le terrain.

Une partie de la plaine est traversée par un large creux. Les animaux suivent un passage moins abrupt. Il faudra faire un détour.

Kito trouve cela injuste.

— Nous allons perdre du temps !

Sana l’encourage à regarder les animaux autour d’eux. Les jeunes, les plus petits et les adultes ont tous besoin de rester groupés.

Kito comprend que courir tout droit n’est pas toujours le meilleur chemin.

Le soir, les gnous atteignent une petite zone herbeuse. Ils se nourrissent et restent ensemble. Kito est fatigué, mais il est également fier d’avoir suivi le rythme."""),
('Le vent de poussière',"""Le lendemain, le vent se lève. Un nuage de poussière traverse la plaine. Par moments, Kito distingue à peine les animaux les plus éloignés.

Il prend peur. Sana est à quelques pas devant lui. Il voudrait se précipiter jusqu’à elle.

Sa mère se rapproche et l’invite à ralentir. Kito garde son attention sur les silhouettes proches. Il ne part pas seul chercher son amie.

Peu à peu, le vent faiblit. La poussière retombe. Sana réapparaît près d’un autre groupe de jeunes et d’adultes.

Kito la rejoint lorsque sa mère l’autorise.

— J’ai cru que je t’avais perdue, lui confie-t-il.

— Moi aussi, j’avais peur, répond Sana.

Ils restent près des adultes pendant le reste de la journée.

Boro marche calmement à côté de plusieurs jeunes. Il ne prétend pas pouvoir arrêter le vent. Il avance en tenant compte de ce qui se passe autour de lui.

Kito découvre qu’un animal expérimenté n’est pas celui qui sait tout prévoir. C’est aussi celui qui adapte son comportement quand les conditions changent."""),
('Un obstacle avant les terres vertes',"""Après plusieurs jours, le troupeau atteint une région où l’herbe s’étend par grandes plaques vertes.

Kito reconnaît l’odeur de l’eau. Mais un cours d’eau coupe le paysage.

Il y a du courant. Plusieurs animaux restent sur la rive. D’autres se déplacent plus loin pour chercher un endroit où les conditions semblent meilleures.

Kito veut les suivre sans attendre. Sa mère le retient près du groupe.

— Nous patienterons ici.

Kito est déçu. Les herbes qu’il espère depuis longtemps sont de l’autre côté.

Sana aussi est impatiente, mais elle remarque que les adultes observent longtemps les lieux.

Le troupeau longe la rive. Plus tard, lorsque les conditions le permettent, les animaux poursuivent leur déplacement ensemble. Kito ne cherche pas à ouvrir un chemin à lui seul. Il reste près de sa mère.

Enfin, ils découvrent une plaine où les pluies ont nourri de jeunes herbes.

Kito est tellement heureux qu’il reste un instant immobile, comme pour retenir ce moment dans sa mémoire."""),
('La récompense du voyage',"""Les gnous se nourrissent paisiblement dans cette nouvelle région. Les zèbres broutent non loin d’eux. Le vent apporte une odeur d’herbe fraîche.

Kito retrouve Sana à côté d’une petite touffe verte.

— Tu te souviens quand j’espérais arriver le premier ? demande-t-il.

Sana rit.

— Et quand nous avons attendu que la poussière retombe !

Kito se rappelle toutes ces journées qui lui semblaient interminables. Il comprend maintenant que chacune lui a permis de se rapprocher de son but.

Sa mère vient les rejoindre.

— Tu as beaucoup grandi pendant ce voyage, lui dit-elle.

Kito ne pense pas à sa taille. Il pense à la patience qu’il a apprise, à la peur qu’il a traversée et aux amis qui l’ont accompagné.

Il sait qu’un autre déplacement viendra un jour, lorsque la saison changera de nouveau. La savane n’est jamais exactement la même. Leur voyage fait partie d’un déplacement qui se répète au fil des saisons.

Cette fois, il n’a plus besoin de vouloir être le premier.

La grande migration lui a montré une chose : avancer ensemble, ce n’est pas avancer moins bien. C’est se donner la chance de poursuivre le voyage.""")],[
q(1,'Pourquoi les gnous commencent-ils leur déplacement ?',['Pour trouver de meilleures ressources','Pour échapper à un autre troupeau','Pour construire un nid'],0),q(3,'Que fait Kito dans le vent de poussière ?',['Il part seul chercher Sana','Il reste près de sa mère','Il ferme les yeux et court'],1),q(5,'Quelle leçon Kito retient-il ?',['Il faut être le premier','Il faut toujours avancer sans pause','Avancer ensemble et patienter aide à atteindre un but'],2),q(2,'Pourquoi le troupeau choisit-il un détour ?',['Pour éviter un passage trop abrupt','Pour chercher un nid','Pour quitter les jeunes'],0),q(4,'Pourquoi les gnous patientent-ils près du cours d’eau ?',['Ils veulent dormir toute la saison','Le courant et les conditions du passage demandent de la prudence','Ils ont oublié leur chemin'],1)],['Raconte un moment où tu as progressé grâce à ta patience.','Pourquoi Kito ne considère-t-il plus les détours comme une perte de temps ?','Qu’est-ce qui, dans les déplacements des gnous, correspond à un fait réel ? Qu’est-ce qui a été imaginé pour raconter les émotions de Kito ?'],'Ressources : ce qui permet de répondre aux besoins. Migration : déplacement saisonnier. Savane : vaste paysage où les herbes dominent, parfois avec des arbres. Rafale : coup de vent soudain. Courant : mouvement de l’eau. Persévérance : continuer malgré la difficulté.','Kito, jeune gnou gris brun à petite crinière noire et cornes courtes, accompagné de sa mère adulte et de Sana légèrement plus brune devant un troupeau de gnous et de zèbres dans la savane.','Kito et Sana retrouvent une plaine d’herbe fraîche avec le troupeau de gnous et quelques zèbres après leur long voyage.',5,(8,13)))
# MR-LECTURE-060C-08 lot 2 : ne pas confondre fiction et observation.
next(b for b in books if b['id']=='MR-LIV-014')['structure']="Fiction animalière. Les dauphins respirent par leur évent et communiquent notamment par des sifflements ; les pensées et intentions de Nino sont imaginées pour le récit."
# Generate independent markdown manuscripts besides canonical JSON.
for b in books:
 folder=BASE/b['editorialId'];folder.mkdir(exist_ok=True)
 text='# '+b['title']+'\n\n'+'\n\n'.join('## '+c['id'][2:]+' — '+c['title']+'\n\n'+'\n\n'.join(c['paragraphs']) for c in b['chapters'])
 (folder/'texte.md').write_text(text+'\n',encoding='utf-8')
(BASE/'books.json').write_text(json.dumps(books,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
for b in books:
 words=sum(len(re.findall(r"[^\W_]+(?:[’'-][^\W_]+)*",p,flags=re.UNICODE)) for c in b['chapters'] for p in c['paragraphs'])
 print(b['id'],b['title'],'niveau',b['level'],'mots',words,'chapitres',len(b['chapters']))
