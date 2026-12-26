const VERSION='2.25';
const SHARED_KEY=(typeof SW_TMDB_KEY==='string'?SW_TMDB_KEY.trim():'');
const KEY=()=>SHARED_KEY||S.key||'';
const FRIENDS=!!window.SW_FRIENDS;
/* ---- settings: theme + language (2.19) ---- */
const UI={theme:'auto',lang:''};
try{Object.assign(UI,JSON.parse(localStorage.getItem('swipewatch-ui')||'{}'))}catch(e){}
if(!['en','fr','ar'].includes(UI.lang)){const n=(navigator.language||'en').slice(0,2);UI.lang=['fr','ar'].includes(n)?n:'en'}
const I18N={
en:{swipe:'Swipe',lists:'Lists',pick:'Pick',settings:'Settings',undo:'Undo',filters:'Filters',
saving:'saving…',savedDev:'saved on this device',syncing:'⟳ syncing…',synced:'☁ synced {0}',syncRej:'⚠ sync token rejected',sync403:'⚠ sync refused (403): the token needs the "gist" permission',syncFail:'⚠ sync failed ({0})',offline:'offline',
loadingN:'loading… {0} titles',nTitles:'{0} titles',tmdbBad:'TMDB key invalid',anilist:'⚠ can\'t reach AniList (English titles/synopsis)',
syncT:'☁ Sync between devices',connected:'Connected.',syncNow:'Sync now',disconnect:'Disconnect this device',syncIntro:'Keeps your lists identical on every device through a private GitHub gist.',syncStep1:'1. On github.com: Settings → Developer settings → Personal access tokens → <i>Tokens (classic)</i> → Generate new token, tick only <b>gist</b>.',syncStep2:'2. Paste the same token on each device:',connect:'Connect &amp; sync',tokenLocal:'The token stays on this device only.',
backT:'🛟 Backup &amp; restore',backBody:'Your lists hold {0} titles and are saved in this browser on this device{1}. Download a copy, or merge an old save file back in (it only adds titles that are missing).',backFriends:' (works on phone and PC; clearing the browser\'s site data would erase them, so download a backup now and then)',dl:'⬇ Download backup',restore:'⬆ Restore from file',backFile:'Desktop Chrome/Edge can also save every change automatically to a file on this computer:',mkFile:'💾 Create save file',openFile:'📂 Open save file',forget:'Forget linked file',restored:'Restored {0} titles from the file.',badFile:'⚠ Could not read that file.',
w:'Watched',n:'Didn\'t watch',q:'Want to watch',tourH:'Swipe the poster',tourP:'Drag it right, left or down.<br>On a PC the arrow keys work too.',tourGo:'Tap anywhere to start',
helpT:'🎓 How to swipe',helpP:'Drag the poster: right = watched, left = didn\'t watch, down = want to watch.',tourAgain:'Show the tutorial again',
shareT:'👥 Share with friends',shareP:'Send friends this link. They get the app with their own empty lists, saved only on their own phone. You can\'t see theirs and they can\'t see yours.',shareBtn:'Share link',noLink:'No link yet',copied:'Link copied',copiedU:'Link copied: {0}',shareText:'Swipe movies, shows & anime and keep your own lists:',askUrl:'Web address of your app (your GitHub Pages link, e.g. https://yourname.github.io/swipewatch/). Correct it here if it is wrong:',copyLink:'Copy this link and send it to your friends:',
keyBn:'🖼️ Movie &amp; TV posters need a free TMDB key.',addKey:'Add key',notNow:'Not now',fileFound:'📂 Your save file <b>{0}</b> was found.',contFile:'Continue with my save file',dontAsk:'Don\'t ask again',
search:'Search your lists…',t_q:'Want to watch',t_w:'Watched',t_n:'Didn\'t watch',t_f:'❤ Favourites',t_d:'Don\'t want',all:'All',movies:'Movies',tv:'TV',anime:'Anime',allGenres:'All genres',k_M:'MOVIE',k_T:'TV SHOW',k_A:'ANIME',SEAS:'{0} SEASONS',seas:'{0} seasons',st_w:'WATCHED',st_n:'NOPE',st_q:'WANT',readSyn:'Read full synopsis',allSeas:'All seasons ({0})',noSwipe:'Nothing to swipe with these filters.',prog:'<b>{0}</b> of {1} swiped · <b>{2}</b> left',ph:'→ watched<br>← didn\'t watch<br>↓ want to watch',toast:'→ Watched &nbsp;·&nbsp; ← Didn\'t watch &nbsp;·&nbsp; ↓ Want to watch',
moveTo:'Move to…',m_q:'＋ Want to watch',m_w:'✓ Watched',m_n:'✕ Didn\'t watch',m_d:'🚫 Don\'t want to watch',favRm:'❤ Remove from favourites',favAdd:'♡ Add to favourites',synBtn:'ⓘ Synopsis',reset:'↺ Remove from all lists (back to the deck)',
dragHint:'Drag ≡ or the poster up/down to change priority',noMatch:'No matches.',nothing:'Nothing here yet.',favT:'Favourite',moveT:'Move to another list',notInList:'not in a list',
synLoad:'Loading synopsis…',synNone:'No synopsis available.',
tmdbT:'Movies &amp; TV with real posters (TMDB)',tmdbP:'Paste a free TMDB API key (themoviedb.org → Settings → API) to load up to ~10,000 popular and top-rated movies and shows with posters.',tmdbPh:'TMDB API key (v3)',loadT:'Load titles',
aboutP:'Everything is shown most-famous-first (anime by AniList popularity, movies and shows by TMDB vote count). Anime ({0} titles) is built in, with posters from MyAnimeList; its badge shows the MAL average, not IMDb. English titles are looked up as you browse and remembered on this device.',
appVer:'App version',catVer:'Catalogue version',titlesLoaded:'Titles loaded',inYour:'In your lists',whatsNew:'What\'s new in {0}',edition:'Edition',ed_own:'Your app (with sync)',ed_fr:'Friends app',
news:['▶ Videos now play through the app’s own player page (yt.html), fixing Error 153 on phones','↗ “Open on YouTube” link on every clip','🔎 Test key button: shows exactly why a YouTube key doesn’t work','📱 For you now plays viral vertical clips (YouTube Shorts), like Reels','▦ Grid view in Lists: 3 thumbnails per row','Fixed “Error 153” on videos','🔥 For you: a feed picked from what you liked','✨ More like this: “if you liked this, you might like…” in the ⋯ menu','🧹 Duplicates cleaned: one card per anime franchise, no more anime twice','Thousands more famous movies and shows to swipe','Bollywood: famous films and classics from 1980 to 2020 (genre “Bollywood”)','Movies and shows open instantly after the first load','Sort and filter your lists by rating, year, origin and date added','Long lists open faster','Settings, light/dark mode and 3 languages (2.19)'],
sGen:'General',sData:'Data',sAbout:'About',appear:'Appearance',th_auto:'Auto',th_autoP:'follows your phone or PC',th_light:'Light',th_dark:'Dark',lang:'Language',back:'Back',
pkTitle:'🎲 What should I watch next?',from:'From:',anyRating:'Any rating',anyYear:'Any year',e20:'2020s',e10:'2010s',e00:'2000s',e90:'1990s',before90:'Before 1990',shuffle:'🎲 Shuffle',pkHint:'Type and genre: use the ☰ filter button at the top.',pkNone:'Choose at least one list to pick from.',pkNoMatch:'Nothing matches these filters. Try a lower rating, another year or All genres.',pkEmpty:'This list is empty. Swipe left (didn\'t watch) or down (want to watch) on titles in 🎬 Swipe to fill it.',pkPos:'{0} of {1} · in {2} · swipe the poster or use ‹ ›',inLists:'your lists',prev:'Previous',next:'Next',rnd:'Random jump',top1:'✓ #1 in Want to watch',watchNext:'▶ Watch next',allN:'All {0} in random order',tapOne:'· tap one to look at it',more:'Show more ({0} left)',nowTop:'✓ {0} is now #1 in Want to watch',s_def:'Default order',s_def_q:'My priority',s_new:'Recently added',s_old:'Oldest added',s_rd:'Rating: high → low',s_ra:'Rating: low → high',s_yd:'Year: newest first',s_ya:'Year: oldest first',s_az:'Title A → Z',s_fam:'Most famous',o_all:'Any origin',o_en:'Hollywood & English',o_hi:'Bollywood (Hindi)',o_ja:'Japanese & anime',o_ko:'Korean',o_fr:'French',o_ot:'Other countries',lReset:'Reset sort & filters',sortHint:'Sorted list · choose “My priority” to drag and reorder',feed:'For you',PARTS:'{0} PARTS',parts:'{0} parts',allParts:'All parts ({0})',fdLoading:'Finding shows and trailers for you…',fdNoKey:'Trailers need a TMDB key: ⚙ Settings → Data.',fdEmpty:'No trailers found with these filters. Try “All” in the ☰ filter.',because:'✨ Because you liked {0}',popularPick:'🔥 Popular pick for you',fWant:'Want',fSeen:'Seen',fNo:'Not for me',fSim:'Similar',fSound:'Sound',fDone_q:'＋ Added to Want to watch',fDone_w:'✓ Marked as watched',fDone_d:'✕ Got it, fewer like this',simT:'If you liked {0}, you might like:',simLoad:'Looking for similar titles…',simNone:'No similar titles found.',m_sim:'✨ More like this',cleaned:'🧹 Cleaned {0} duplicates from your lists',gridV:'Grid view',listV:'List view',fdLoadingV:'Finding viral vertical clips for you…',ytT:'Vertical clips (YouTube key)',ytNeed:'The feed shows short vertical clips from YouTube, like Reels. Add a free YouTube key once to turn it on.',ytP:'Get a free YouTube Data API key: console.cloud.google.com → new project → APIs & Services → enable “YouTube Data API v3” → Credentials → Create credentials → API key. Then under the key’s “Application restrictions” choose “Websites” and add nodharu.github.io/*.',ytPh:'YouTube API key',ytSave:'Save key',ytTrailers:'Watch trailers for now',ytShared:'A shared YouTube key is set in config.js, so vertical clips are on for everyone.',ytQuota:'Daily YouTube limit reached. New clips come back tomorrow; clips already found still play.',ytBad:'YouTube refused the key. Check it in ⚙ Settings → Data.',views:'{0} views',clipOf:'Clip by {0}',ytTest:'🔎 Test key',ytTesting:'Testing the key with YouTube…',ytOk:'✓ The key works. Open 🔥 For you.',ytFix:'Fix the key',yr_ref:'Blocked by the website restriction. In Google Cloud → Credentials → your key → Application restrictions → Websites, put exactly: https://nodharu.github.io/* then Save and wait 5 minutes.',yr_dis:'“YouTube Data API v3” is not enabled in this project. Google Cloud → APIs & Services → Library → search it → Enable. Make sure the key is in the same project.',yr_api:'The key is not allowed to use YouTube. In the key’s “API restrictions”, tick “YouTube Data API v3” (or choose “Don’t restrict key” to test), then Save.',yr_inv:'The key is not valid. Copy it again from Google Cloud (it starts with AIza) and paste it with no spaces.',yr_net:'Could not reach YouTube. Check your internet connection or turn off an ad/privacy blocker for this site.',yr_other:'YouTube said: {0}',ytOpen:'Open on YouTube ↗'},
fr:{swipe:'Swiper',lists:'Listes',pick:'Choisir',settings:'Paramètres',undo:'Annuler',filters:'Filtres',
saving:'enregistrement…',savedDev:'enregistré sur cet appareil',syncing:'⟳ synchronisation…',synced:'☁ synchronisé à {0}',syncRej:'⚠ jeton de synchro refusé',sync403:'⚠ synchro refusée (403) : le jeton doit avoir la permission « gist »',syncFail:'⚠ échec de la synchro ({0})',offline:'hors ligne',
loadingN:'chargement… {0} titres',nTitles:'{0} titres',tmdbBad:'clé TMDB invalide',anilist:'⚠ AniList injoignable (titres anglais/résumés)',
syncT:'☁ Synchronisation entre appareils',connected:'Connecté.',syncNow:'Synchroniser',disconnect:'Déconnecter cet appareil',syncIntro:'Garde vos listes identiques sur tous vos appareils grâce à un gist GitHub privé.',syncStep1:'1. Sur github.com : Settings → Developer settings → Personal access tokens → <i>Tokens (classic)</i> → Generate new token, cochez seulement <b>gist</b>.',syncStep2:'2. Collez le même jeton sur chaque appareil :',connect:'Connecter &amp; synchroniser',tokenLocal:'Le jeton reste uniquement sur cet appareil.',
backT:'🛟 Sauvegarde &amp; restauration',backBody:'Vos listes contiennent {0} titres et sont enregistrées dans ce navigateur, sur cet appareil{1}. Téléchargez une copie, ou fusionnez un ancien fichier de sauvegarde (seuls les titres manquants sont ajoutés).',backFriends:' (fonctionne sur téléphone et PC ; effacer les données du site dans le navigateur les supprimerait, alors téléchargez une sauvegarde de temps en temps)',dl:'⬇ Télécharger une sauvegarde',restore:'⬆ Restaurer depuis un fichier',backFile:'Sur ordinateur, Chrome/Edge peut aussi enregistrer automatiquement chaque modification dans un fichier :',mkFile:'💾 Créer un fichier de sauvegarde',openFile:'📂 Ouvrir un fichier de sauvegarde',forget:'Oublier le fichier lié',restored:'{0} titres restaurés depuis le fichier.',badFile:'⚠ Impossible de lire ce fichier.',
w:'Vu',n:'Pas vu',q:'À voir',tourH:'Swipez l’affiche',tourP:'Faites-la glisser à droite, à gauche ou vers le bas.<br>Sur PC, les flèches du clavier marchent aussi.',tourGo:'Touchez n’importe où pour commencer',
helpT:'🎓 Comment swiper',helpP:'Faites glisser l’affiche : droite = vu, gauche = pas vu, bas = à voir.',tourAgain:'Revoir le tutoriel',
shareT:'👥 Partager avec des amis',shareP:'Envoyez ce lien à vos amis. Ils auront l’appli avec leurs propres listes vides, enregistrées uniquement sur leur téléphone. Vous ne voyez pas les leurs et ils ne voient pas les vôtres.',shareBtn:'Partager le lien',noLink:'Pas encore de lien',copied:'Lien copié',copiedU:'Lien copié : {0}',shareText:'Swipez films, séries et animés et gardez vos propres listes :',askUrl:'Adresse web de votre appli (votre lien GitHub Pages, ex. https://votrenom.github.io/swipewatch/). Corrigez-la ici si elle est fausse :',copyLink:'Copiez ce lien et envoyez-le à vos amis :',
keyBn:'🖼️ Les affiches des films et séries nécessitent une clé TMDB gratuite.',addKey:'Ajouter une clé',notNow:'Plus tard',fileFound:'📂 Votre fichier de sauvegarde <b>{0}</b> a été trouvé.',contFile:'Continuer avec ce fichier',dontAsk:'Ne plus demander',
search:'Rechercher dans vos listes…',t_q:'À voir',t_w:'Vus',t_n:'Pas vus',t_f:'❤ Favoris',t_d:'Pas intéressé',all:'Tout',movies:'Films',tv:'Séries',anime:'Animés',allGenres:'Tous les genres',k_M:'FILM',k_T:'SÉRIE',k_A:'ANIMÉ',SEAS:'{0} SAISONS',seas:'{0} saisons',st_w:'VU',st_n:'NON',st_q:'À VOIR',readSyn:'Lire le résumé complet',allSeas:'Toutes les saisons ({0})',noSwipe:'Rien à swiper avec ces filtres.',prog:'<b>{0}</b> sur {1} swipés · <b>{2}</b> restants',ph:'→ vu<br>← pas vu<br>↓ à voir',toast:'→ Vu &nbsp;·&nbsp; ← Pas vu &nbsp;·&nbsp; ↓ À voir',
moveTo:'Déplacer vers…',m_q:'＋ À voir',m_w:'✓ Vu',m_n:'✕ Pas vu',m_d:'🚫 Pas intéressé',favRm:'❤ Retirer des favoris',favAdd:'♡ Ajouter aux favoris',synBtn:'ⓘ Résumé',reset:'↺ Retirer de toutes les listes (retour au paquet)',
dragHint:'Faites glisser ≡ ou l’affiche vers le haut/bas pour changer la priorité',noMatch:'Aucun résultat.',nothing:'Rien ici pour l’instant.',favT:'Favori',moveT:'Déplacer vers une autre liste',notInList:'dans aucune liste',
synLoad:'Chargement du résumé…',synNone:'Aucun résumé disponible.',
tmdbT:'Films et séries avec de vraies affiches (TMDB)',tmdbP:'Collez une clé API TMDB gratuite (themoviedb.org → Settings → API) pour charger jusqu’à ~10 000 films et séries populaires et les mieux notés, avec affiches.',tmdbPh:'Clé API TMDB (v3)',loadT:'Charger les titres',
aboutP:'Tout est affiché du plus connu au moins connu (animés selon la popularité AniList, films et séries selon le nombre de votes TMDB). Les animés ({0} titres) sont intégrés, avec les affiches de MyAnimeList ; leur badge affiche la moyenne MAL, pas IMDb. Les titres anglais sont récupérés pendant la navigation et mémorisés sur cet appareil.',
appVer:'Version de l’appli',catVer:'Version du catalogue',titlesLoaded:'Titres chargés',inYour:'Dans vos listes',whatsNew:'Nouveautés de la {0}',edition:'Édition',ed_own:'Votre appli (avec synchro)',ed_fr:'Appli des amis',
news:['▶ Les vidéos passent par la page lecteur de l’appli (yt.html) : corrige l’erreur 153 sur téléphone','↗ Lien « Ouvrir sur YouTube » sur chaque clip','🔎 Bouton Tester la clé : explique pourquoi une clé YouTube ne marche pas','📱 Pour vous affiche des clips verticaux viraux (YouTube Shorts), comme des Reels','▦ Vue grille dans les listes : 3 vignettes par ligne','Correction de « Erreur 153 » sur les vidéos','🔥 Pour vous : un fil choisi selon vos goûts','✨ Plus comme ça : « si vous avez aimé ceci, vous aimerez… » dans le menu ⋯','🧹 Doublons nettoyés : une carte par franchise d’animé, plus d’animé en double','Des milliers de films et séries célèbres en plus à swiper','Bollywood : films célèbres et classiques de 1980 à 2020 (genre « Bollywood »)','Les films et séries s’ouvrent instantanément après le premier chargement','Triez et filtrez vos listes par note, année, origine et date d’ajout','Les longues listes s’ouvrent plus vite','Paramètres, mode clair/sombre et 3 langues (2.19)'],
sGen:'Général',sData:'Données',sAbout:'À propos',appear:'Apparence',th_auto:'Auto',th_autoP:'suit votre téléphone ou PC',th_light:'Clair',th_dark:'Sombre',lang:'Langue',back:'Retour',
pkTitle:'🎲 Que regarder ensuite ?',from:'Depuis :',anyRating:'Toute note',anyYear:'Toute année',e20:'Années 2020',e10:'Années 2010',e00:'Années 2000',e90:'Années 1990',before90:'Avant 1990',shuffle:'🎲 Mélanger',pkHint:'Type et genre : utilisez le bouton de filtre ☰ en haut.',pkNone:'Choisissez au moins une liste.',pkNoMatch:'Rien ne correspond à ces filtres. Essayez une note plus basse, une autre période ou Tous les genres.',pkEmpty:'Cette liste est vide. Swipez à gauche (pas vu) ou vers le bas (à voir) des titres dans 🎬 Swiper pour la remplir.',pkPos:'{0} sur {1} · dans {2} · swipez l’affiche ou utilisez ‹ ›',inLists:'vos listes',prev:'Précédent',next:'Suivant',rnd:'Saut aléatoire',top1:'✓ N°1 de À voir',watchNext:'▶ À regarder ensuite',allN:'Les {0} dans un ordre aléatoire',tapOne:'· touchez-en un pour le voir',more:'Afficher plus ({0} restants)',nowTop:'✓ {0} est maintenant n°1 de À voir',s_def:'Ordre par défaut',s_def_q:'Ma priorité',s_new:'Ajoutés récemment',s_old:'Ajoutés en premier',s_rd:'Note : haute → basse',s_ra:'Note : basse → haute',s_yd:'Année : récents d’abord',s_ya:'Année : anciens d’abord',s_az:'Titre A → Z',s_fam:'Les plus connus',o_all:'Toute origine',o_en:'Hollywood & anglais',o_hi:'Bollywood (hindi)',o_ja:'Japonais & animés',o_ko:'Coréen',o_fr:'Français',o_ot:'Autres pays',lReset:'Réinitialiser tri & filtres',sortHint:'Liste triée · choisissez « Ma priorité » pour glisser et réordonner',feed:'Pour vous',PARTS:'{0} PARTIES',parts:'{0} parties',allParts:'Toutes les parties ({0})',fdLoading:'Recherche de titres et de bandes-annonces pour vous…',fdNoKey:'Les bandes-annonces nécessitent une clé TMDB : ⚙ Paramètres → Données.',fdEmpty:'Aucune bande-annonce avec ces filtres. Essayez « Tout » dans le filtre ☰.',because:'✨ Parce que vous avez aimé {0}',popularPick:'🔥 Populaire, choisi pour vous',fWant:'À voir',fSeen:'Vu',fNo:'Pas pour moi',fSim:'Similaires',fSound:'Son',fDone_q:'＋ Ajouté à À voir',fDone_w:'✓ Marqué comme vu',fDone_d:'✕ Compris, moins de titres comme ça',simT:'Si vous avez aimé {0}, vous aimerez peut-être :',simLoad:'Recherche de titres similaires…',simNone:'Aucun titre similaire trouvé.',m_sim:'✨ Plus de titres comme ça',cleaned:'🧹 {0} doublons retirés de vos listes',gridV:'Vue grille',listV:'Vue liste',fdLoadingV:'Recherche de clips verticaux viraux pour vous…',ytT:'Clips verticaux (clé YouTube)',ytNeed:'Le fil affiche de courts clips verticaux de YouTube, comme des Reels. Ajoutez une fois une clé YouTube gratuite pour l’activer.',ytP:'Obtenez une clé gratuite « YouTube Data API » : console.cloud.google.com → nouveau projet → API et services → activez « YouTube Data API v3 » → Identifiants → Créer des identifiants → Clé API. Ensuite, dans « Restrictions relatives aux applications », choisissez « Sites web » et ajoutez nodharu.github.io/*.',ytPh:'Clé API YouTube',ytSave:'Enregistrer la clé',ytTrailers:'Voir des bandes-annonces en attendant',ytShared:'Une clé YouTube partagée est définie dans config.js : les clips verticaux sont activés pour tout le monde.',ytQuota:'Limite YouTube du jour atteinte. Nouveaux clips demain ; les clips déjà trouvés restent disponibles.',ytBad:'YouTube a refusé la clé. Vérifiez-la dans ⚙ Paramètres → Données.',views:'{0} vues',clipOf:'Clip de {0}',ytTest:'🔎 Tester la clé',ytTesting:'Test de la clé avec YouTube…',ytOk:'✓ La clé fonctionne. Ouvrez 🔥 Pour vous.',ytFix:'Corriger la clé',yr_ref:'Bloquée par la restriction de site. Dans Google Cloud → Identifiants → votre clé → Restrictions relatives aux applications → Sites web, mettez exactement : https://nodharu.github.io/* puis Enregistrer et attendez 5 minutes.',yr_dis:'« YouTube Data API v3 » n’est pas activée dans ce projet. Google Cloud → API et services → Bibliothèque → cherchez-la → Activer. Vérifiez que la clé est dans le même projet.',yr_api:'La clé n’a pas le droit d’utiliser YouTube. Dans « Restrictions relatives aux API », cochez « YouTube Data API v3 » (ou « Ne pas restreindre la clé » pour tester), puis Enregistrer.',yr_inv:'La clé n’est pas valide. Recopiez-la depuis Google Cloud (elle commence par AIza) et collez-la sans espaces.',yr_net:'Impossible de joindre YouTube. Vérifiez votre connexion ou désactivez un bloqueur de pubs/confidentialité pour ce site.',yr_other:'YouTube a répondu : {0}',ytOpen:'Ouvrir sur YouTube ↗'},
ar:{swipe:'سحب',lists:'القوائم',pick:'اختيار',settings:'الإعدادات',undo:'تراجع',filters:'الفلاتر',
saving:'جارٍ الحفظ…',savedDev:'محفوظ على هذا الجهاز',syncing:'⟳ جارٍ المزامنة…',synced:'☁ تمت المزامنة {0}',syncRej:'⚠ رمز المزامنة مرفوض',sync403:'⚠ المزامنة مرفوضة (403): يجب أن يملك الرمز صلاحية "gist"',syncFail:'⚠ فشلت المزامنة ({0})',offline:'غير متصل',
loadingN:'جارٍ التحميل… {0} عنوان',nTitles:'{0} عنوان',tmdbBad:'مفتاح TMDB غير صالح',anilist:'⚠ تعذّر الوصول إلى AniList (العناوين الإنجليزية والملخصات)',
syncT:'☁ المزامنة بين الأجهزة',connected:'متصل.',syncNow:'مزامنة الآن',disconnect:'فصل هذا الجهاز',syncIntro:'يُبقي قوائمك متطابقة على كل أجهزتك عبر gist خاص على GitHub.',syncStep1:'1. على github.com: ‏Settings ← Developer settings ← Personal access tokens ← <i>Tokens (classic)</i> ← Generate new token، وفعّل <b>gist</b> فقط.',syncStep2:'2. الصق نفس الرمز على كل جهاز:',connect:'اتصال ومزامنة',tokenLocal:'يبقى الرمز على هذا الجهاز فقط.',
backT:'🛟 النسخ الاحتياطي والاستعادة',backBody:'تحتوي قوائمك على {0} عنوانًا وهي محفوظة في هذا المتصفح على هذا الجهاز{1}. نزّل نسخة، أو ادمج ملف حفظ قديمًا (يُضيف العناوين الناقصة فقط).',backFriends:' (يعمل على الهاتف والكمبيوتر؛ مسح بيانات الموقع من المتصفح سيحذفها، لذا نزّل نسخة احتياطية من حين لآخر)',dl:'⬇ تنزيل نسخة احتياطية',restore:'⬆ استعادة من ملف',backFile:'يمكن لمتصفح Chrome أو Edge على الكمبيوتر حفظ كل تغيير تلقائيًا في ملف على هذا الجهاز:',mkFile:'💾 إنشاء ملف حفظ',openFile:'📂 فتح ملف حفظ',forget:'إلغاء ربط الملف',restored:'تمت استعادة {0} عنوانًا من الملف.',badFile:'⚠ تعذّرت قراءة هذا الملف.',
w:'شاهدته',n:'لم أشاهده',q:'أريد مشاهدته',tourH:'اسحب الملصق',tourP:'اسحبه يمينًا أو يسارًا أو للأسفل.<br>على الكمبيوتر تعمل مفاتيح الأسهم أيضًا.',tourGo:'المس أي مكان للبدء',
helpT:'🎓 طريقة السحب',helpP:'اسحب الملصق: يمين = شاهدته، يسار = لم أشاهده، أسفل = أريد مشاهدته.',tourAgain:'عرض الشرح مرة أخرى',
shareT:'👥 المشاركة مع الأصدقاء',shareP:'أرسل هذا الرابط لأصدقائك. سيحصلون على التطبيق بقوائم فارغة خاصة بهم، محفوظة على هواتفهم فقط. لا يمكنك رؤية قوائمهم ولا يمكنهم رؤية قوائمك.',shareBtn:'مشاركة الرابط',noLink:'لا يوجد رابط بعد',copied:'تم نسخ الرابط',copiedU:'تم نسخ الرابط: {0}',shareText:'تصفّح الأفلام والمسلسلات والأنمي واحتفظ بقوائمك:',askUrl:'عنوان تطبيقك على الويب (رابط GitHub Pages، مثل https://yourname.github.io/swipewatch/). صحّحه هنا إن كان خاطئًا:',copyLink:'انسخ هذا الرابط وأرسله لأصدقائك:',
keyBn:'🖼️ ملصقات الأفلام والمسلسلات تحتاج مفتاح TMDB مجانيًا.',addKey:'إضافة مفتاح',notNow:'ليس الآن',fileFound:'📂 تم العثور على ملف الحفظ <b>{0}</b>.',contFile:'المتابعة بملف الحفظ',dontAsk:'لا تسألني مجددًا',
search:'ابحث في قوائمك…',t_q:'أريد مشاهدته',t_w:'شاهدته',t_n:'لم أشاهده',t_f:'❤ المفضلة',t_d:'لا أريده',all:'الكل',movies:'أفلام',tv:'مسلسلات',anime:'أنمي',allGenres:'كل التصنيفات',k_M:'فيلم',k_T:'مسلسل',k_A:'أنمي',SEAS:'{0} مواسم',seas:'{0} مواسم',st_w:'شاهدته',st_n:'لا',st_q:'أريده',readSyn:'قراءة الملخص كاملًا',allSeas:'كل المواسم ({0})',noSwipe:'لا شيء للسحب بهذه الفلاتر.',prog:'تم سحب <b>{0}</b> من {1} · بقي <b>{2}</b>',ph:'→ شاهدته<br>← لم أشاهده<br>↓ أريد مشاهدته',toast:'→ شاهدته &nbsp;·&nbsp; ← لم أشاهده &nbsp;·&nbsp; ↓ أريد مشاهدته',
moveTo:'نقل إلى…',m_q:'＋ أريد مشاهدته',m_w:'✓ شاهدته',m_n:'✕ لم أشاهده',m_d:'🚫 لا أريد مشاهدته',favRm:'❤ إزالة من المفضلة',favAdd:'♡ إضافة إلى المفضلة',synBtn:'ⓘ الملخص',reset:'↺ إزالة من كل القوائم (العودة إلى البطاقات)',
dragHint:'اسحب ≡ أو الملصق للأعلى أو للأسفل لتغيير الأولوية',noMatch:'لا نتائج.',nothing:'لا شيء هنا بعد.',favT:'مفضلة',moveT:'نقل إلى قائمة أخرى',notInList:'ليس في أي قائمة',
synLoad:'جارٍ تحميل الملخص…',synNone:'لا يوجد ملخص.',
tmdbT:'أفلام ومسلسلات بملصقات حقيقية (TMDB)',tmdbP:'الصق مفتاح TMDB API مجانيًا (themoviedb.org ← Settings ← API) لتحميل ما يصل إلى ~10,000 فيلم ومسلسل شائع وعالي التقييم مع الملصقات.',tmdbPh:'مفتاح TMDB API ‏(v3)',loadT:'تحميل العناوين',
aboutP:'يُعرض كل شيء حسب الشهرة أولًا (الأنمي حسب شعبيته على AniList، والأفلام والمسلسلات حسب عدد التصويتات على TMDB). الأنمي ({0} عنوانًا) مدمج مع ملصقات من MyAnimeList، وشارته تعرض متوسط تقييم MAL وليس IMDb. يتم جلب العناوين الإنجليزية أثناء التصفح وحفظها على هذا الجهاز.',
appVer:'إصدار التطبيق',catVer:'إصدار الكتالوج',titlesLoaded:'العناوين المحمّلة',inYour:'في قوائمك',whatsNew:'الجديد في {0}',edition:'النسخة',ed_own:'تطبيقك (مع المزامنة)',ed_fr:'تطبيق الأصدقاء',
news:['▶ الفيديوهات تعمل الآن عبر صفحة المشغّل الخاصة بالتطبيق (yt.html) لإصلاح الخطأ 153 على الهاتف','↗ رابط "افتح على YouTube" في كل مقطع','🔎 زر اختبار المفتاح: يوضح سبب عدم عمل مفتاح YouTube','📱 تبويب لك يعرض الآن مقاطع عمودية رائجة (YouTube Shorts) مثل الريلز','▦ عرض شبكي في القوائم: 3 صور في كل صف','إصلاح "الخطأ 153" في الفيديوهات','🔥 لك: محتوى مختار حسب ما أعجبك','✨ المزيد من هذا النوع: "إذا أعجبك هذا فقد يعجبك…" في قائمة ⋯','🧹 تنظيف التكرار: بطاقة واحدة لكل سلسلة أنمي، ولا أنمي مكرر بعد الآن','آلاف الأفلام والمسلسلات المشهورة الإضافية للسحب','بوليوود: أفلام مشهورة وكلاسيكيات من 1980 إلى 2020 (تصنيف "Bollywood")','الأفلام والمسلسلات تفتح فورًا بعد أول تحميل','رتّب قوائمك وصفّها حسب التقييم والسنة والأصل وتاريخ الإضافة','القوائم الطويلة تفتح أسرع','الإعدادات والوضع الفاتح/الداكن و3 لغات (2.19)'],
sGen:'عام',sData:'البيانات',sAbout:'حول',appear:'المظهر',th_auto:'تلقائي',th_autoP:'يتبع هاتفك أو الكمبيوتر',th_light:'فاتح',th_dark:'داكن',lang:'اللغة',back:'رجوع',
pkTitle:'🎲 ماذا أشاهد بعد ذلك؟',from:'من:',anyRating:'أي تقييم',anyYear:'أي سنة',e20:'2020–2029',e10:'2010–2019',e00:'2000–2009',e90:'1990–1999',before90:'قبل 1990',shuffle:'🎲 خلط',pkHint:'النوع والتصنيف: استخدم زر الفلتر ☰ في الأعلى.',pkNone:'اختر قائمة واحدة على الأقل.',pkNoMatch:'لا شيء يطابق هذه الفلاتر. جرّب تقييمًا أقل أو فترة أخرى أو كل التصنيفات.',pkEmpty:'هذه القائمة فارغة. اسحب يسارًا (لم أشاهده) أو للأسفل (أريد مشاهدته) على العناوين في 🎬 سحب لملئها.',pkPos:'{0} من {1} · في {2} · اسحب الملصق أو استخدم ‹ ›',inLists:'قوائمك',prev:'السابق',next:'التالي',rnd:'قفزة عشوائية',top1:'✓ الأول في أريد مشاهدته',watchNext:'▶ شاهده التالي',allN:'الكل ({0}) بترتيب عشوائي',tapOne:'· المس عنوانًا لعرضه',more:'عرض المزيد (بقي {0})',nowTop:'✓ أصبح {0} الأول في أريد مشاهدته',s_def:'الترتيب الافتراضي',s_def_q:'أولويتي',s_new:'الأحدث إضافةً',s_old:'الأقدم إضافةً',s_rd:'التقييم: الأعلى أولًا',s_ra:'التقييم: الأدنى أولًا',s_yd:'السنة: الأحدث أولًا',s_ya:'السنة: الأقدم أولًا',s_az:'العنوان (A ← Z)',s_fam:'الأشهر',o_all:'أي أصل',o_en:'هوليوود والإنجليزية',o_hi:'بوليوود (هندي)',o_ja:'ياباني وأنمي',o_ko:'كوري',o_fr:'فرنسي',o_ot:'دول أخرى',lReset:'إعادة ضبط الترتيب والفلاتر',sortHint:'قائمة مرتبة · اختر "أولويتي" للسحب وإعادة الترتيب',feed:'لك',PARTS:'{0} أجزاء',parts:'{0} أجزاء',allParts:'كل الأجزاء ({0})',fdLoading:'جارٍ البحث عن عناوين ومقاطع دعائية لك…',fdNoKey:'المقاطع الدعائية تحتاج مفتاح TMDB: ⚙ الإعدادات ← البيانات.',fdEmpty:'لا توجد مقاطع دعائية بهذه الفلاتر. جرّب "الكل" في فلتر ☰.',because:'✨ لأنك أحببت {0}',popularPick:'🔥 رائج، اخترناه لك',fWant:'أريده',fSeen:'شاهدته',fNo:'لا يهمني',fSim:'مشابه',fSound:'الصوت',fDone_q:'＋ أضيف إلى أريد مشاهدته',fDone_w:'✓ تم وضعه كمشاهَد',fDone_d:'✕ حسنًا، سنعرض أقل من هذا',simT:'إذا أعجبك {0} فقد يعجبك:',simLoad:'جارٍ البحث عن عناوين مشابهة…',simNone:'لم يتم العثور على عناوين مشابهة.',m_sim:'✨ المزيد من هذا النوع',cleaned:'🧹 تم حذف {0} عنصرًا مكررًا من قوائمك',gridV:'عرض شبكي',listV:'عرض قائمة',fdLoadingV:'جارٍ البحث عن مقاطع عمودية رائجة لك…',ytT:'مقاطع عمودية (مفتاح YouTube)',ytNeed:'يعرض الفيد مقاطع عمودية قصيرة من YouTube مثل الريلز. أضف مفتاح YouTube مجانيًا مرة واحدة لتفعيله.',ytP:'احصل على مفتاح YouTube Data API مجاني: ‏console.cloud.google.com ← مشروع جديد ← APIs & Services ← فعّل "YouTube Data API v3" ← Credentials ← Create credentials ← API key. ثم في "Application restrictions" اختر "Websites" وأضف nodharu.github.io/*.',ytPh:'مفتاح YouTube API',ytSave:'حفظ المفتاح',ytTrailers:'شاهد المقاطع الدعائية الآن',ytShared:'تم تعيين مفتاح YouTube مشترك في config.js، لذا المقاطع العمودية مفعّلة للجميع.',ytQuota:'تم بلوغ حد YouTube اليومي. مقاطع جديدة غدًا، والمقاطع التي وُجدت ما زالت تعمل.',ytBad:'رفض YouTube المفتاح. تحقق منه في ⚙ الإعدادات ← البيانات.',views:'{0} مشاهدة',clipOf:'مقطع من {0}',ytTest:'🔎 اختبار المفتاح',ytTesting:'جارٍ اختبار المفتاح مع YouTube…',ytOk:'✓ المفتاح يعمل. افتح 🔥 لك.',ytFix:'إصلاح المفتاح',yr_ref:'محظور بسبب قيد الموقع. في Google Cloud ← Credentials ← مفتاحك ← Application restrictions ← Websites ضع بالضبط: https://nodharu.github.io/* ثم Save وانتظر 5 دقائق.',yr_dis:'واجهة "YouTube Data API v3" غير مفعّلة في هذا المشروع. Google Cloud ← APIs & Services ← Library ← ابحث عنها ← Enable. وتأكد أن المفتاح في نفس المشروع.',yr_api:'المفتاح غير مسموح له باستخدام YouTube. في "API restrictions" فعّل "YouTube Data API v3" (أو اختر "Don’t restrict key" للاختبار) ثم Save.',yr_inv:'المفتاح غير صالح. انسخه مجددًا من Google Cloud (يبدأ بـ AIza) والصقه بدون مسافات.',yr_net:'تعذّر الوصول إلى YouTube. تحقق من الإنترنت أو أوقف مانع الإعلانات/الخصوصية لهذا الموقع.',yr_other:'رد YouTube: {0}',ytOpen:'افتح على YouTube ↗'}};
const T=(k,...a)=>{const d=I18N[UI.lang]||I18N.en;let s=d[k];if(s==null)s=I18N.en[k];if(s==null)return k;return typeof s==='string'?s.replace(/\{(\d)\}/g,(m,i)=>a[i]):s};
const RTL=()=>UI.lang==='ar';

const BASE=`The Shawshank Redemption|1994|M|Drama|9.3
The Godfather|1972|M|Crime,Drama|9.2
The Dark Knight|2008|M|Action,Crime|9.0
Pulp Fiction|1994|M|Crime,Drama|8.9
Inception|2010|M|Sci-Fi,Action|8.8
Interstellar|2014|M|Sci-Fi,Drama|8.7
Parasite|2019|M|Thriller,Drama|8.5
Breaking Bad|2008|T|Crime,Drama|9.5
Game of Thrones|2011|T|Fantasy,Drama|9.2
The Office|2005|T|Comedy|9.0
Stranger Things|2016|T|Sci-Fi,Horror|8.7`.split('\n').map((l,i)=>{const[t,y,k,g,r]=l.split('|');return{id:'b'+i,t,y,k,g:g.split(','),r:+r,rs:'IMDb',vc:50000}});
const P='https://cdn.myanimelist.net/images/anime/';
const SE={},SMAP={};
const CAT=[...BASE,...ANIME.map(a=>{const g=a[3]?a[3].split(','):['Anime'],id='a'+a[5];
  const o={id,t:a[0],y:a[1],k:'A',g,r:a[4],rs:'MAL',img:P+a[6]+'l.jpg',fb:P+a[6]+'.jpg|'+P+a[6]+'t.jpg',th:P+a[6]+'.jpg',mal:/^\d+$/.test(a[5])?a[5]:0,f:a[7]};
  if(a[8])o.seasons=a[8].map((q,k)=>{const z={id:id+'.'+(k+1),k:'A',t:q[0],y:q[1],r:q[2],rs:'MAL',g,img:P+q[4]+'l.jpg',fb:P+q[4]+'.jpg|'+P+q[4]+'t.jpg',th:P+q[4]+'.jpg',mal:q[3]};SE[z.id]=z;SMAP['a'+q[3]]=id;return z});
  return o})];
const M={};CAT.forEach(x=>M[x.id]=x);const DK=new Set(BASE.map(b=>b.t.toLowerCase()+b.y));
/* ---- 2.21: one card per anime franchise (seasons, movies and specials together) ---- */
const FROOT=t=>{let s=String(t).toLowerCase().replace(/\((tv|movie|\d{4})\)/g,' ');
  s=s.split(/: | - | ~|\s(?:the\s)?movie\b|\sseason\b|\spart\s?\d|\s(?:\d+(?:st|nd|rd|th)|second|third|final)\s+season\b/)[0];
  s=s.replace(/[^a-z0-9\u00c0-\u024f]+/g,' ').trim().replace(/\s+(ii|iii|iv|v|2|3|4|5)$/,'').trim();return s.length>=2?s:''};
(function(){const G={};for(const x of CAT){if(x.k!=='A')continue;const r=FROOT(x.t);if(r)(G[r]=G[r]||[]).push(x)}
  const PL=t=>String(t).toLowerCase().replace(/\((tv|movie|\d{4})\)/g,' ').replace(/[^a-z0-9\u00c0-\u024f]+/g,' ').trim();
  for(const r in G){const v=G[r];if(v.length<2)continue;v.sort((a,b)=>(b.f||0)-(a.f||0));const fmax=v[0].f||0,bi=v.findIndex(x=>PL(x.t)===r);if(bi>0)v.unshift(v.splice(bi,1)[0]);const main=v[0],parts=[],seen=new Set();main.f=Math.max(main.f||0,fmax);
    for(const x of v){for(const z of(x.seasons||[x])){const k=z.mal||z.id;if(seen.has(k))continue;seen.add(k);
      parts.push(z===x?Object.assign({},x,{id:x===main?x.id+'.m':x.id,seasons:undefined,fr:undefined}):z)}}
    parts.sort((a,b)=>(+a.y||0)-(+b.y||0)||String(a.t).localeCompare(String(b.t)));
    main.seasons=parts;main.fr=1;for(const z of parts){SE[z.id]=z;if(z.mal&&'a'+z.mal!==main.id)SMAP['a'+z.mal]=main.id}
    for(const x of v.slice(1)){delete M[x.id];SMAP[x.id]=main.id}}})();
let S={s:{},q:[],h:[],items:{},key:'',en:{},meta:{},pr:{},ts:{},qt:0,fav:{},fts:{}};
let order=[];
const TK={};
let view='swipe',tab='q',ft='all',fg='all',fh=null,dirty=false,timer;
const $=s=>document.querySelector(s),main=$('#main');
const get=id=>M[id]||SE[id]||S.items[id];
const pass=x=>x&&(ft==='all'||x.k===ft)&&(fg==='all'||x.g.includes(fg));
const hue=t=>{let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))%360;return h};
const bg=t=>{const h=hue(t);return`linear-gradient(155deg,hsl(${h} 70% 42%),hsl(${(h+50)%360} 65% 16%))`};
const GEN=()=>[...new Set(Object.values(M).flatMap(x=>x.g))].sort();
/* ---- saving to a file on the PC ---- */
const DATA=()=>JSON.stringify(S,(k,v)=>k==='seasons'||k==='si'?undefined:v);
function save(){stamp();try{if(!fh)localCache()}catch(e){}dirty=true;clearTimeout(timer);timer=setTimeout(flush,500);if(SY().token){clearTimeout(syt);syt=setTimeout(sync,2500)}st()}
async function flush(){if(!fh)return st();try{const w=await fh.createWritable();await w.write(DATA());await w.close();dirty=false}catch(e){}st()}
function st(){$('#st').textContent=[fh?(dirty?T('saving'):'✓ '+fh.name):(dirty?T('savedDev'):''),syncMsg].filter(Boolean).join(' · ');const e=$('#sm');if(e)e.textContent=syncMsg}
function adopt(o){S=Object.assign({s:{},q:[],h:[],items:{},key:'',en:{},meta:{},pr:{},ts:{},qt:0,fav:{},fts:{}},o);S.q=S.q.filter(i=>S.s[i]==='q');resetPrev()}
async function linkFile(open){try{
  if(open){[fh]=await showOpenFilePicker({types:[{accept:{'application/json':['.json']}}]});adopt(JSON.parse(await(await fh.getFile()).text()))}
  else{fh=await showSaveFilePicker({suggestedName:'swipewatch-data.json',types:[{accept:{'application/json':['.json']}}]});await flush()}
  putH(fh);st();boot();render()}catch(e){}}
function exportF(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([DATA()],{type:'application/json'}));a.download='swipewatch-data.json';a.click();dirty=false;st()}
function importF(){const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{adopt(JSON.parse(await i.files[0].text()));save();boot();render()};i.click()}
addEventListener('beforeunload',e=>{if(false){}});
/*SYNC-CORE-START*/
let prev={s:{},q:'[]',f:{}},syt,syncMsg='',tmdbOnce=false,lastTouch=0;
function resetPrev(){S.ts=S.ts||{};S.fav=S.fav||{};S.fts=S.fts||{};prev={s:Object.assign({},S.s),q:JSON.stringify(S.q),f:Object.assign({},S.fav)}}
function stamp(){S.ts=S.ts||{};const now=Date.now();
  for(const id in S.s)if(prev.s[id]!==S.s[id])S.ts[id]=now;
  for(const id in prev.s)if(!(id in S.s)){S.s[id]=null;S.ts[id]=now}
  S.fav=S.fav||{};S.fts=S.fts||{};for(const id in S.fav)if(prev.f[id]!==S.fav[id])S.fts[id]=now;for(const id in prev.f)if(!(id in S.fav)){S.fav[id]=null;S.fts[id]=now}
  const qj=JSON.stringify(S.q);if(qj!==prev.q)S.qt=now;prev={s:Object.assign({},S.s),q:qj,f:Object.assign({},S.fav)}}
function mergeS(L,R){const o=Object.assign({},L);o.s={};o.ts={};o.items=Object.assign({},R.items,L.items);
  const ids=new Set([...Object.keys(L.s||{}),...Object.keys(R.s||{})]);
  for(const id of ids){const tl=(L.ts||{})[id]||0,tr=(R.ts||{})[id]||0,useR=tr>tl,src=useR?R:L;
    o.s[id]=src.s&&src.s[id]!==undefined?src.s[id]:null;o.ts[id]=Math.max(tl,tr);if(useR&&R.items&&R.items[id])o.items[id]=R.items[id]}
  const nw=(R.qt||0)>(L.qt||0)?R:L,ot=nw===R?L:R,nq=nw.q||[];
  o.q=[...nq,...(ot.q||[]).filter(i=>!nq.includes(i))].filter(i=>o.s[i]==='q');
  for(const id in o.s)if(o.s[id]==='q'&&!o.q.includes(id))o.q.push(id);
  o.fav={};o.fts={};for(const id of new Set([...Object.keys(L.fav||{}),...Object.keys(R.fav||{})])){const tl=(L.fts||{})[id]||0,tr=(R.fts||{})[id]||0,src=tr>tl?R:L;o.fav[id]=src.fav&&src.fav[id]?1:null;o.fts[id]=Math.max(tl,tr)}
  o.qt=Math.max(L.qt||0,R.qt||0);o.key=L.key||R.key||'';return o}
/*SYNC-CORE-END*/
/* ---- sync through a private GitHub gist ---- */
const SY=()=>{try{return JSON.parse(localStorage.getItem('swipewatch-sync')||'{}')}catch(e){return{}}};
const setSY=o=>{try{localStorage.setItem('swipewatch-sync',JSON.stringify(o))}catch(e){}};
async function gh(path,opt){const r=await fetch('https://api.github.com'+path,Object.assign({},opt,{headers:{Authorization:'Bearer '+SY().token,Accept:'application/vnd.github+json','Content-Type':'application/json'}}));
  if(!r.ok){const e=new Error('HTTP '+r.status);e.status=r.status;throw e}return r.json()}
const slim=()=>{const o=JSON.parse(DATA());o.meta={};o.en={};o.pr={};o.popDone=0;o.h=[];for(const id in o.items){delete o.items[id].syn;delete o.items[id].qd}return o};
async function findGist(){const s=SY();if(s.gid)return s.gid;const l=await gh('/gists?per_page=100');const g=l.find(x=>x.description==='SwipeWatch sync');if(g){setSY(Object.assign(s,{gid:g.id}));return g.id}return null}
async function pull(){const gid=await findGist();if(!gid)return null;const g=await gh('/gists/'+gid),f=g.files['swipewatch-data.json'];if(!f)return null;
  let t=f.content;if(f.truncated)t=await(await fetch(f.raw_url)).text();return JSON.parse(t)}
async function push(){const s=SY(),body=JSON.stringify({description:'SwipeWatch sync',public:false,files:{'swipewatch-data.json':{content:JSON.stringify(slim())}}});
  if(s.gid)await gh('/gists/'+s.gid,{method:'PATCH',body});else{const g=await gh('/gists',{method:'POST',body});setSY(Object.assign(s,{gid:g.id}))}}
let syncing=false;
async function sync(){if(!SY().token||syncing)return;syncing=true;syncMsg=T('syncing');st();
  try{const rem=await pull();let changed=false,need=true;
    if(rem){const before=JSON.stringify([S.s,S.q,S.fav]);const m=mergeS(S,Object.assign({s:{},q:[],items:{},ts:{}},rem));S=Object.assign({},S,m);resetPrev();
      for(const id in S.meta){const o=M[id]||SE[id];if(o){o.t2=S.meta[id].e;o.syn=S.meta[id].d}}
      changed=before!==JSON.stringify([S.s,S.q,S.fav]);need=JSON.stringify([S.s,S.q,S.ts,S.fav,S.fts])!==JSON.stringify([rem.s,rem.q,rem.ts,rem.fav,rem.fts]);
      if(KEY()&&!tmdbOnce){tmdbOnce=true;loadTMDB(125)}migrateSeasons();fixJA();resort()}
    if(need)await push();
    syncMsg=T('synced',new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}));
    if(changed){try{if(!fh)localCache()}catch(e){}dirty=true;clearTimeout(timer);timer=setTimeout(flush,500);const t=document.querySelector('#top'),stale=t&&S.s[t.dataset.id];if(stale||(Date.now()-lastTouch>2500&&!document.querySelector('.row.drag')))render()}}
  catch(e){syncMsg=e.status===401?T('syncRej'):e.status===403?T('sync403'):T('syncFail',e.message||T('offline'))}
  syncing=false;st()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});setInterval(sync,60000);
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{lastTouch=Date.now()},true));
function syncBox(){if(FRIENDS)return'';const s=SY();return`<div class="box"><b>${T('syncT')}</b><br>${s.token?`${T('connected')} <span id="sm">${esc(syncMsg)}</span><br><br><button id="sb1" class="on">${T('syncNow')}</button> <button id="sb2">${T('disconnect')}</button>`:
  `${T('syncIntro')}<br>${T('syncStep1')}<br>${T('syncStep2')}<br><br><input id="tok" placeholder="ghp_…" style="width:100%" dir="ltr"><br><br><button id="sb3" class="on">${T('connect')}</button>`}<br><small>${T('tokenLocal')}</small></div>`}
function bindSync(g){g('tr1',()=>{view='swipe';render();showTour()});g('sh1',shareApp);g('r1',exportF);g('r2',restoreF);g('sb1',()=>sync());g('sb2',()=>{setSY({});syncMsg='';renderSet()});g('sb3',()=>{const t=($('#tok').value||'').trim();if(!t)return;setSY({token:t});syncMsg='';sync().then(()=>renderSet())})}
function backupBox(){const n=Object.values(S.s).filter(Boolean).length,fs='showSaveFilePicker'in window&&!FRIENDS;
  return`<div class="box"><b>${T('backT')}</b><br>${T('backBody',n,FRIENDS?T('backFriends'):'')}<br><br><button id="r1">${T('dl')}</button> <button id="r2">${T('restore')}</button><br><small id="rm"></small>${fs?`<br><br><small>${T('backFile')}</small><br><button id="b1">${T('mkFile')}</button> <button id="b2">${T('openFile')}</button> <button id="b6">${T('forget')}</button>`:''}</div>`}
function restoreFrom(o){let n=0;S.fav=S.fav||{};const it=o.items||{};
  for(const id in(o.s||{})){const v=o.s[id];if(!v||S.s[id])continue;S.s[id]=v;if(it[id])S.items[id]=it[id];n++}
  for(const id of(o.q||[]))if(S.s[id]==='q'&&!S.q.includes(id))S.q.push(id);
  for(const id in(o.fav||{}))if(o.fav[id]&&!S.fav[id]){S.fav[id]=1;if(it[id]&&!S.items[id])S.items[id]=it[id]}
  if(o.key&&!S.key)S.key=o.key;migrateSeasons();save();return n}
function restoreF(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
  i.onchange=async()=>{let msg;try{msg=T('restored',restoreFrom(JSON.parse(await i.files[0].text())))}catch(e){msg=T('badFile')}render();const m=$('#rm');if(m)m.textContent=msg};i.click()}
const tour=document.createElement('div');tour.id='tour';tour.hidden=true;
document.body.appendChild(tour);
const toast=document.createElement('div');toast.id='toast';document.body.appendChild(toast);
let ttm;function hideTour(){clearTimeout(ttm);if(tour.hidden)return;tour.hidden=true;try{localStorage.setItem('swipewatch-tour','1')}catch(e){}}
function showTour(){tour.hidden=false;clearTimeout(ttm);ttm=setTimeout(hideTour,12000)}
tour.onclick=hideTour;
function flashHint(){toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3800)}
function helpBox(){return`<div class="box"><b>${T('helpT')}</b><br>${T('helpP')}<br><br><button id="tr1">${T('tourAgain')}</button></div>`}
function shareBox(){return`<div class="box"><b>${T('shareT')}</b><br>${T('shareP')}<br><br><button id="sh1" class="on">${T('shareBtn')}</button> <small id="shm"></small></div>`}
function shareUrl(){let b=/^https?:$/.test(location.protocol)?location.origin+location.pathname:'';
  if(!b){let old='';try{old=localStorage.getItem('swipewatch-shareurl')||''}catch(e){}
    b=(prompt(T('askUrl'),old)||'').trim();
    if(!/^https?:\/\//.test(b))return'';try{localStorage.setItem('swipewatch-shareurl',b)}catch(e){}}
  return b.replace(/[^/]*\.html$/,'').replace(/\/?$/,'/')+'friends.html'}
async function shareApp(){const u=shareUrl();const m=$('#shm');if(!u){if(m)m.textContent=T('noLink');return}
  try{if(navigator.share)await navigator.share({title:'SwipeWatch',text:T('shareText'),url:u});else{await navigator.clipboard.writeText(u);if(m)m.textContent=T('copied');st26(T('copiedU',u))}}catch(e){if(e&&e.name!=='AbortError'){try{prompt(T('copyLink'),u)}catch(x){}}}}
function st26(t){const e=$('#st');if(e){e.textContent=t;setTimeout(st,4000)}}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
const st28=document.createElement('style');st28.textContent='@media (min-width:900px){.hint{font-size:13px}}';document.head.appendChild(st28);
function localCache(){try{localStorage.setItem('swipewatch',DATA())}catch(e){try{localStorage.setItem('swipewatch',JSON.stringify(slim()))}catch(e2){}}}
function loadCache(){try{const v=localStorage.getItem('swipewatch');if(v)adopt(JSON.parse(v))}catch(e){}}
async function clearH(){try{(await idb()).transaction('h','readwrite').objectStore('h').delete('file')}catch(e){}fh=null;pending=null;st();render()}
document.addEventListener('click',e=>{if(e.target.id==='bf'||e.target.id==='b6')clearH()});
function registerSW(){if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{})}
/* ---- TMDB (movies + TV with real posters), cached on the device (2.20) ---- */
let GM={},busy=false;
async function tm(path,p){const r=await fetch(`https://api.themoviedb.org/3/${path}${path.includes('?')?'&':'?'}api_key=${KEY()}&page=${p||1}`);if(!r.ok)throw 0;return r.json()}
const JA=new Set();const CATV=3,CAT_DAYS=4,CF=['id','t','t2','syn','vc','y','k','g','r','rs','ol','img','th'];
const cdb=()=>new Promise((res,rej)=>{const r=indexedDB.open('swipewatch-cat',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onsuccess=()=>res(r.result);r.onerror=rej});
async function catGet(){try{const d=await cdb();return await new Promise(res=>{const q=d.transaction('c').objectStore('c').get('tmdb');q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(e){return null}}
async function catPut(v){try{(await cdb()).transaction('c','readwrite').objectStore('c').put(v,'tmdb')}catch(e){}}
function tmItem(x,k){const nm=x.title||x.name,on=x.original_title||x.original_name||nm,ol=x.original_language||'en',fo=ol!=='en'&&ol!=='hi',y=((x.release_date||x.first_air_date)||'').slice(0,4);
  const o={id:'t'+k[0]+x.id,t:fo?on:nm,t2:on!==nm?(fo?nm:on):'',syn:x.overview||'',vc:x.vote_count,y,k:k==='movie'?'M':'T',g:(x.genre_ids||[]).map(i=>GM[i]).filter(Boolean),r:Math.round(x.vote_average*10)/10,rs:'TMDB',ol,img:'https://image.tmdb.org/t/p/w780'+x.poster_path,th:'https://image.tmdb.org/t/p/w342'+x.poster_path};
  if(ol==='hi'&&o.k==='M')o.g.unshift('Bollywood');return o}
function addTM(x,k){if(x.original_language==='ja'&&(x.genre_ids||[]).includes(16)){JA.add('t'+k[0]+x.id);return 0}if(!x.poster_path||!x.vote_count)return 0;const id='t'+k[0]+x.id,o=M[id];
  if(o){o.vc=x.vote_count;o.r=Math.round(x.vote_average*10)/10;return 1}
  const nm=x.title||x.name;if(DK.has(nm.toLowerCase()+((x.release_date||x.first_air_date)||'').slice(0,4)))return 0;M[id]=tmItem(x,k);return 2}
/* Bollywood: the most-voted Hindi films of each decade, 1980–2020 */
const BOLLY=[[1980,1989,20,20],[1990,1999,25,40],[2000,2009,30,150],[2010,2020,35,250]];
async function loadBolly(){for(const[a,b,cnt,vmin]of BOLLY){let got=0;
  for(let p=1;p<=2&&got<cnt;p++){let r;try{r=await tm(`discover/movie?with_original_language=hi&primary_release_date.gte=${a}-01-01&primary_release_date.lte=${b}-12-31&sort_by=vote_count.desc&vote_count.gte=${vmin}&include_adult=false`,p)}catch(e){break}
    for(const x of r.results||[]){if(got>=cnt)break;if(addTM(x,'movie'))got++}if(!r.results||r.results.length<20)break}}}
async function loadTMDB(pages){if(!KEY()||busy)return;busy=true;
  const c=await catGet();let had=false,fresh=false;
  if(c&&c.v===CATV&&c.items&&c.items.length){Object.assign(GM,c.GM||{});for(const x of c.items){if(x.ol==='ja'&&x.g&&x.g.includes('Animation')){JA.add(x.id);continue}if(!M[x.id])M[x.id]=x}had=true;fresh=Date.now()-c.ts<CAT_DAYS*864e5;
    resort();$('#st').textContent=T('nTitles',Object.keys(M).length);render()}
  if(fresh){busy=false;fixJA();return}
  try{for(const k of['movie','tv']){(await tm(`genre/${k}/list`)).genres.forEach(g=>GM[g.id]=g.name)}}catch(e){busy=false;if(!had)$('#st').textContent=T('tmdbBad');return}
  await loadBolly();resort();
  let n=0,fails=0;const jobs=[];for(let p=1;p<=pages;p++)for(const k of['movie','tv'])for(const l of['popular','top_rated'])jobs.push([k,l,p]);for(let p=1;p<=150;p++)for(const k of['movie','tv'])jobs.push([k,'disc',p]);const total=jobs.length;
  while(jobs.length){const batch=jobs.splice(0,12);
    await Promise.all(batch.map(async([k,l,p])=>{try{(await tm(l==='disc'?`discover/${k}?sort_by=vote_count.desc&vote_count.gte=100&include_adult=false`:`${k}/${l}`,p)).results.forEach(x=>{if(addTM(x,k)===2)n++})}catch(e){fails++}}));
    if(!had)$('#st').textContent=T('loadingN',Object.keys(M).length);resort()}
  if(fails<total/2)catPut({v:CATV,ts:Date.now(),GM,items:Object.values(M).filter(x=>x.id[0]==='t').map(x=>{const o={};CF.forEach(f=>{if(x[f]!==undefined)o[f]=x[f]});return o})});
  busy=false;$('#st').textContent=T('nTitles',Object.keys(M).length);if(!had||n)render();fixJA()}
function boot(){for(const id in S.en)if(M[id])M[id].t2=S.en[id];for(const id in S.meta){const o=M[id]||SE[id];if(o){o.t2=S.meta[id].e;o.syn=S.meta[id].d}}resort();loadPop();if(KEY()){tmdbOnce=true;loadTMDB(125)}}
/* ---- Synopsis + English names (anime) via AniList ---- */
let mdl=null;const MQ=[];let mr=0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sleep=t=>new Promise(r=>setTimeout(r,t));
const clean=s=>(s||'').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/\n{3,}/g,'\n\n').trim();
function setMeta(x,e,d){x.t2=e&&e.toLowerCase()!==x.t.toLowerCase()?e:'';x.syn=d;S.meta[x.id]={e:x.t2,d};if(S.items[x.id]){S.items[x.id].t2=x.t2;S.items[x.id].syn=d}
  document.querySelectorAll('[data-en="'+x.id+'"]').forEach(n=>n.textContent=x.t2);
  document.querySelectorAll('[data-sy="'+x.id+'"]').forEach(n=>n.textContent=sn(x));
  if(mdl===x.id&&!$('#modal').hidden){$('#mt2').textContent=x.t2;$('#mb').textContent=d||T('synNone')}save()}
function ensureMeta(x){if(!x||x.k!=='A'||x.syn!==undefined||!x.mal||x.qd)return;x.qd=1;MQ.push(x);if(!mr){mr=1;setTimeout(pumpMeta,50)}}
async function pumpMeta(){while(MQ.length){const b=MQ.splice(0,25);
  try{const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify({query:'query($ids:[Int]){Page(perPage:25){media(idMal_in:$ids,type:ANIME){idMal title{english}description(asHtml:false)}}}',variables:{ids:b.map(x=>+x.mal)}})});
    if(r.status===429){b.forEach(x=>{x.qd=0;MQ.push(x)});await sleep(8000);continue}
    if(!r.ok)throw 0;const med=(await r.json()).data.Page.media;
    b.forEach(x=>{const m=med.find(z=>String(z.idMal)===String(x.mal));setMeta(x,m&&m.title.english||'',m?clean(m.description):'')})}
  catch(e){b.forEach(x=>x.qd=0);$('#st').textContent=T('anilist');break}
  await sleep(700)}mr=0}
function showSyn(id){const x=get(id);if(!x)return;mdl=id;ensureMeta(M[id]||SE[id]);$('#mt').textContent=x.t;$('#mt2').textContent=x.t2||'';
  $('#mb').textContent=x.syn||(x.k==='A'&&x.syn===undefined?T('synLoad'):T('synNone'));$('#modal').hidden=false}
document.addEventListener('click',e=>{const b=e.target.closest('[data-more]');if(b)showSyn(b.dataset.more);if(e.target.id==='modal'||e.target.id==='mx')$('#modal').hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').hidden=true});
/* ---- remember the save file and re-open it automatically ---- */
let pending=null;
const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open('swipewatch-handle',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onsuccess=()=>res(r.result);r.onerror=rej});
async function putH(x){try{(await idb()).transaction('h','readwrite').objectStore('h').put(x,'file')}catch(e){}}
async function getH(){const d=await idb();return new Promise(res=>{const q=d.transaction('h').objectStore('h').get('file');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)})}
async function loadFrom(x){const o=JSON.parse(await(await x.getFile()).text()),cur=S;adopt(o);
  for(const id in cur.s)if(!(id in S.s)){S.s[id]=cur.s[id];S.items[id]=cur.items[id]||S.items[id];if(cur.s[id]==='q')S.q.push(id)}
  fh=x;migrateSeasons();boot();if(cur.h.length)save()}
async function autoOpen(){try{if(!('showSaveFilePicker'in window)||SY().token||FRIENDS)return;const x=await getH();if(!x)return;
  if(await x.queryPermission({mode:'readwrite'})==='granted'){await loadFrom(x);st();render()}else{pending=x;render()}}catch(e){}}
let nokey=false;
function banner(){const b=$('#bn');if(!pending){b.innerHTML=!KEY()&&view!=='set'&&!nokey?`<div class="box">${T('keyBn')} <button id="bk" class="on">${T('addKey')}</button> <button id="bx">${T('notNow')}</button></div>`:'';
  const k=$('#bk');if(k){k.onclick=()=>{openSet('data')};$('#bx').onclick=()=>{nokey=true;banner()}}return}
  b.innerHTML=`<div class="box">${T('fileFound',esc(pending.name))}<br><br><button id="bc" class="on">${T('contFile')}</button> <button id="bf">${T('dontAsk')}</button></div>`;
  $('#bc').onclick=async()=>{try{if(await pending.requestPermission({mode:'readwrite'})==='granted'){await loadFrom(pending);pending=null;st();render()}}catch(e){}}}
/* ---- drag to re-prioritise ---- */
function bindDrag(){document.querySelectorAll('[data-hd]').forEach(h=>h.onpointerdown=e=>{
  const row=h.closest('.row'),id=h.dataset.hd,rows=[...main.querySelectorAll('.row')],ids=rows.map(r=>r.querySelector('[data-hd]').dataset.hd),i0=rows.indexOf(row),y0=e.clientY;
  const mids=rows.map(r=>{const b=r.getBoundingClientRect();return b.top+b.height/2}),rh=rows.length>1?mids[1]-mids[0]:0;let j=i0;
  h.setPointerCapture(e.pointerId);row.classList.add('drag');rows.forEach(r=>r.style.transition='transform .12s');row.style.transition='none';
  h.onpointermove=ev=>{const dy=ev.clientY-y0;row.style.transform=`translateY(${dy}px)`;const my=mids[i0]+dy;j=mids.filter((m,k)=>k!==i0&&m<my).length;
    rows.forEach((r,k)=>{if(k===i0)return;const o=k<i0?k:k-1,ni=o<j?o:o+1;r.style.transform=`translateY(${(ni-k)*rh}px)`})};
  const end=()=>{h.onpointermove=h.onpointerup=h.onpointercancel=null;
    if(j!==i0){const others=ids.filter(x=>x!==id);S.q=S.q.filter(x=>x!==id);
      if(j===0)S.q.splice(S.q.indexOf(others[0]),0,id);else S.q.splice(S.q.indexOf(others[j-1])+1,0,id);save()}render()};
  h.onpointerup=end;h.onpointercancel=end})}
/* ---- fame ordering: most famous first, types interleaved ---- */
const KO={M:0,T:1,A:2};
const popR=x=>{const r=(x.seasons||[x]).map(z=>z.mal&&S.pr?S.pr[z.mal]:null).filter(v=>v!=null);return r.length?Math.min(...r):null};
const sc=x=>x.k==='A'?(popR(x)!=null?1e6-popR(x):x.f||0):(x.vc||0)*(x.ol==='hi'&&x.k==='M'?3:1);
function resort(){const by={},rk={};for(const id in M){const x=M[id];(by[x.k]=by[x.k]||[]).push(x)}
  for(const k in by){by[k].sort((a,b)=>sc(b)-sc(a));by[k].forEach((x,i)=>rk[x.id]=i+(x.id[0]==='b'?1e5:0))}
  order=Object.keys(M).sort((a,b)=>rk[a]-rk[b]||KO[M[a].k]-KO[M[b].k])}
let popBusy=false;
async function loadPop(){if(popBusy||S.popDone)return;popBusy=true;let rank=0;
  try{for(let p=1;p<=40;p++){const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({query:'query($p:Int){Page(page:$p,perPage:50){media(type:ANIME,sort:POPULARITY_DESC,format_in:[TV,MOVIE]){idMal}}}',variables:{p}})});
    if(r.status===429){await sleep(8000);p--;continue}if(!r.ok)throw 0;
    (await r.json()).data.Page.media.forEach(m=>{if(m.idMal!=null&&S.pr[m.idMal]==null)S.pr[m.idMal]=rank;rank++});
    await sleep(800);if(p%5===0)resort()}
    S.popDone=1;save()}catch(e){}
  popBusy=false;resort()}
/* ---- UI ---- */
let sq='';
const sqEl=document.createElement('input');sqEl.id='sq';sqEl.type='search';sqEl.oninput=()=>{sq=sqEl.value;render()};$('#filters').after(sqEl);
const ftog=document.createElement('button'),HDR=document.querySelector('header');ftog.id='ftog';HDR.insertBefore(ftog,$('#undo'));HDR.appendChild($('#filters'));
ftog.onclick=e=>{e.stopPropagation();HDR.classList.toggle('fopen')};
document.addEventListener('click',e=>{if(e.target.isConnected&&!e.target.closest('header'))HDR.classList.remove('fopen')});
const st21=document.createElement('style');st21.textContent='#sq{width:100%;margin:0 0 10px;padding:10px 14px;border-radius:12px}.tabs{flex-wrap:wrap}.tabs button{flex:1 1 30%}.act{max-width:140px}.act button.fv{color:#ff4d6d}.mb{display:block;width:100%;text-align:left;margin:6px 0;padding:12px 14px}.mb.on{border-color:var(--acc)}#mnx{position:absolute;top:12px;right:12px;padding:6px 10px}';document.head.appendChild(st21);
const TABN={};
const matchQ=x=>!sq.trim()||[x.t,x.t2,x.y,...(x.seasons||[]).map(z=>z.t)].join(' ').toLowerCase().includes(sq.trim().toLowerCase());
function listIds(k){return k==='q'?S.q.filter(i=>S.s[i]==='q'):k==='f'?Object.keys(S.fav||{}).filter(i=>S.fav[i]):Object.keys(S.s).filter(i=>S.s[i]===k)}
function chips(){const f=[['all',T('all')],['M',T('movies')],['T',T('tv')],['A',T('anime')]];let c=null;
  if(view==='lists'){c={all:0,M:0,T:0,A:0};listIds(tab).map(get).filter(x=>x&&(fg==='all'||x.g.includes(fg))&&matchQ(x)&&lsOk(x)).forEach(x=>{c.all++;c[x.k]++})}
  else if(view==='pick'){c={all:0,M:0,T:0,A:0};pkPool(true).map(get).forEach(x=>{c.all++;c[x.k]++})}
  $('#filters').innerHTML=f.map(([k,l])=>`<button class="${ft===k?'on':''}" data-t="${k}">${l}${c?` (${c[k]})`:''}</button>`).join('')+`<select id="gsel"><option value="all">${T('allGenres')}</option>${GEN().map(g=>`<option ${fg===g?'selected':''}>${g}</option>`).join('')}</select>`;
  $('#gsel').onchange=e=>{fg=e.target.value;render()};document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ft=b.dataset.t;render()});
  const TN={all:T('all'),M:T('movies'),T:T('tv'),A:T('anime')};ftog.textContent='☰ '+TN[ft]+(fg!=='all'?' · '+fg:'')+(c?' · '+c.all:'')+' ▾';ftog.classList.toggle('act',ft!=='all'||fg!=='all')}
const img=(x,t)=>{const s=t?x.th:x.img;return s?`<img class="${t?'':'pi'}" ${t?'loading="lazy"':''} referrerpolicy="no-referrer" src="${s}" data-fb="${x.fb||''}" onerror="var f=(this.dataset.fb||'').split('|').filter(Boolean);if(f.length){this.src=f.shift();this.dataset.fb=f.join('|')}else this.remove()">`:''};
const sn=x=>{const s=x.syn||'';return s.length>260?s.slice(0,260).replace(/\s+\S*$/,'')+'…':s};
const synHTML=x=>`<div class="syn" data-sy="${x.id}">${esc(sn(x))}</div><button class="more" data-more="${x.id}">${T('readSyn')}</button>`;
const shown=x=>x.seasons&&x.si>=0?x.seasons[x.si]:x;
const seaSel=x=>x.seasons?`<select class="sea" data-sea="${x.id}"><option value="-1">${T(x.fr?'allParts':'allSeas',x.seasons.length)}</option>${x.seasons.map((z,i)=>`<option value="${i}"${x.si===i?' selected':''}>${i+1}. ${esc(z.t)} · ${z.y||'?'} · ★${z.r.toFixed(1)}</option>`).join('')}</select>`:'';
function cardHTML(x,top){const v=shown(x);return`<div class="poster" style="background:${bg(x.t)}">${img(v)}<span class="type">${TK[x.k]}${x.seasons?' · '+T(x.fr?'PARTS':'SEAS',x.seasons.length):''}</span><span class="imdb"><small>${v.rs}</small>★ ${v.r.toFixed(1)}</span>${top?`<div class="stamp s-w">${T('st_w')}</div><div class="stamp s-n">${T('st_n')}</div><div class="stamp s-q">${T('st_q')}</div>`:''}<h2>${v.t}</h2><div class="t2" data-en="${v.id}">${v.t2||''}</div><p>${v.y} · ${x.g.join(' · ')}</p>${top?seaSel(x)+synHTML(v):''}</div>`}
function decide(x,v){S.s[x.id]=v;S.items[x.id]=x;S.h.push(x.id);if(v==='q'){S.q=S.q.filter(i=>i!==x.id);S.q.push(x.id)}save()}
function renderSwipe(){const deck=[];for(const id of order){if(!S.s[id]&&pass(M[id])){deck.push(M[id]);if(deck.length>2)break}}
  if(!deck.length){main.innerHTML=progress()+`<div class="empty">${T('noSwipe')}</div>`;return}
  const a=deck[0],b=deck[1];deck.forEach(z=>ensureMeta(shown(z)));
  main.innerHTML=progress()+`<div class="deck">${b?`<div class="card back">${cardHTML(b,false)}</div>`:''}<div class="card" id="top" data-id="${a.id}">${cardHTML(a,true)}</div></div>`;
  const el=$('#top'),st_=el.querySelectorAll('.stamp');let sx,sy,dx=0,dy=0,drag=false;
  const fly=v=>{if(el.dataset.gone)return;el.dataset.gone=1;const X=v==='w'?1:v==='n'?-1:0;el.style.transition='transform .28s,opacity .28s';el.style.transform=`translate(${X*600}px,${v==='q'?700:dy}px) rotate(${X*30}deg)`;el.style.opacity=0;setTimeout(()=>{decide(a,v);render()},230)};
  el.onpointerdown=e=>{if(e.target.closest('button,select'))return;drag=true;sx=e.clientX;sy=e.clientY;el.style.transition='none';el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(!drag)return;dx=e.clientX-sx;dy=Math.max(-30,e.clientY-sy);el.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/18}deg)`;const dn=dy>Math.abs(dx);st_[0].style.opacity=!dn&&dx>0?Math.min(1,dx/110):0;st_[1].style.opacity=!dn&&dx<0?Math.min(1,-dx/110):0;st_[2].style.opacity=dn?Math.min(1,dy/110):0};
  const end=()=>{if(!drag)return;drag=false;if(dy>110&&dy>Math.abs(dx))fly('q');else if(dx>110)fly('w');else if(dx<-110)fly('n');else{el.style.transition='transform .2s';el.style.transform='';st_.forEach(s=>s.style.opacity=0)}dx=dy=0};
  el.onpointerup=end;el.onpointercancel=end;window.SW_FLY=fly}
function move(id,d){const vis=S.q.filter(i=>{const x=get(i);return pass(x)&&matchQ(x)});if(d==='top')S.q=[id,...S.q.filter(i=>i!==id)];else{const o=vis[vis.indexOf(id)+d];if(o==null)return;const a=S.q.indexOf(id),b=S.q.indexOf(o);[S.q[a],S.q[b]]=[S.q[b],S.q[a]]}save();render()}
/* ---- 2.21: merge duplicate entries in your lists (strongest status wins) ---- */
const PRI={w:4,q:3,d:2,n:1};let cleanedN=0;
function mergeInto(from,to){const v=S.s[from];if(!v||from===to)return false;const cur=S.s[to];
  if(!cur||PRI[v]>PRI[cur]){S.s[to]=v;S.items[to]=M[to]||get(to);
    if(v==='q'){const k=S.q.indexOf(from);S.q=S.q.filter(i=>i!==from&&i!==to);k>=0?S.q.splice(Math.min(k,S.q.length),0,to):S.q.push(to)}else S.q=S.q.filter(i=>i!==to)}
  S.s[from]=null;S.q=S.q.filter(i=>i!==from);if(S.fav&&S.fav[from]){S.fav[to]=1;S.fav[from]=null}cleanedN++;return true}
function migrateSeasons(){let ch=false;
  for(const id of Object.keys(S.s)){const g=SMAP[id];if(g&&g!==id&&S.s[id]&&mergeInto(id,g))ch=true}
  for(const id of Object.keys(S.fav||{})){const g=SMAP[id];if(!g||g===id||!S.fav[id])continue;S.fav[g]=1;S.fav[id]=null;ch=true}
  if(ch)save()}
document.addEventListener('change',e=>{const t=e.target.closest&&e.target.closest('[data-sea]');if(t){const x=M[t.dataset.sea];if(x){x.si=+t.value;render()}}});
const st24=document.createElement('style');st24.textContent='.sea{margin-top:8px;max-width:100%;font-size:12px;background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:6px 8px}.info .sea{display:block;width:100%;background:var(--card);color:var(--fg);border:1px solid var(--line)}.poster select.sea{position:relative;z-index:2}';document.head.appendChild(st24);
let PO=false;try{PO=localStorage.getItem('swipewatch-prog')==='1'}catch(e){}
document.addEventListener('click',e=>{const p=e.target.closest&&e.target.closest('.prog');if(p){PO=!PO;p.classList.toggle('open',PO);try{localStorage.setItem('swipewatch-prog',PO?'1':'0')}catch(x){}}});
const tr=(...a)=>T(...a);
function progress(){const tot={M:0,T:0,A:0},dn={M:0,T:0,A:0};for(const id in M){const x=M[id];tot[x.k]++;if(S.s[id])dn[x.k]++}
  const T=tot.M+tot.T+tot.A,D=dn.M+dn.T+dn.A,f=n=>n.toLocaleString();
  return`<div class="prog${PO?' open':''}"><div class="bar"><i style="width:${T?Math.max(1,Math.round(D/T*100)):0}%"></i></div><div class="pt"><span>${tr('prog',f(D),f(T),f(T-D))}</span><span class="chev">▾</span></div><div class="pk"><span>🎬 ${tr('movies')} ${f(dn.M)}/${f(tot.M)}</span><span>📺 ${tr('tv')} ${f(dn.T)}/${f(tot.T)}</span><span>⛩ ${tr('anime')} ${f(dn.A)}/${f(tot.A)}</span></div><div class="ph">${tr('ph')}</div></div>`}
const st25=document.createElement('style');st25.textContent='.prog{margin:0 0 10px}.bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.bar i{display:block;height:100%;background:var(--acc)}.pt{font-size:13px;margin-top:6px}.pk{font-size:12px;color:var(--mut);margin-top:2px}.deck{height:min(58vh,520px)}';document.head.appendChild(st25);
function toggleFav(id){S.fav=S.fav||{};S.fav[id]=S.fav[id]?null:1;save();render()}
function setStatus(id,v){if(v==='x'){delete S.s[id];S.q=S.q.filter(i=>i!==id);if(S.fav)S.fav[id]=null}else{S.s[id]=v;S.q=S.q.filter(i=>i!==id);if(v==='q')S.q.push(id)}save();render()}
const mn=document.createElement('div');mn.className='modal';mn.id='menu';mn.hidden=true;document.body.appendChild(mn);
function openMenu(id){const x=get(id),cur=S.s[id],fv=S.fav&&S.fav[id];const b=(k,l,on)=>`<button class="mb${on?' on':''}" data-act="${k}">${l}</button>`;
  mn.innerHTML=`<div class="mc"><button id="mnx">✕</button><h3>${esc(x.t)}</h3><div class="t2m">${T('moveTo')}</div>${b('q',T('m_q'),cur==='q')}${b('w',T('m_w'),cur==='w')}${b('n',T('m_n'),cur==='n')}${b('d',T('m_d'),cur==='d')}${b('f',fv?T('favRm'):T('favAdd'))}${b('sim',T('m_sim'))}${b('syn',T('synBtn'))}${b('x',T('reset'))}</div>`;
  mn.hidden=false;mn.onclick=e=>{if(e.target===mn||e.target.id==='mnx'){mn.hidden=true;return}const a=e.target.closest('[data-act]');if(!a)return;const k=a.dataset.act;mn.hidden=true;
    if(k==='f')toggleFav(id);else if(k==='syn')showSyn(id);else if(k==='sim')showSimilar(id);else setStatus(id,k)}}
addEventListener('keydown',e=>{if(e.key==='Escape')mn.hidden=true});
/* ---- Lists: sort + filters + paging (2.20) ---- */
const LS={sort:'def',min:0,era:'all',org:'all',view:'list',more:60};
try{const o=JSON.parse(localStorage.getItem('swipewatch-lists')||'{}');['sort','era','org','view'].forEach(k=>{if(o[k])LS[k]=o[k]});if(o.min!=null)LS.min=+o.min}catch(e){}
const lsSave=()=>{try{localStorage.setItem('swipewatch-lists',JSON.stringify({sort:LS.sort,min:LS.min,era:LS.era,org:LS.org,view:LS.view}))}catch(e){}};
const ORG=x=>{const o=x.k==='A'?'ja':(x.ol||'en');return['en','hi','ja','ko','fr'].includes(o)?o:'ot'};
const eraIn=(y,e)=>{y=parseInt(y)||0;if(e==='all')return true;if(e==='old')return y>0&&y<1990;return y>=+e&&y<+e+10};
const lsOk=x=>x&&(+x.r||0)>=LS.min&&eraIn(x.y,LS.era)&&(LS.org==='all'||ORG(x)===LS.org);
const lsActive=()=>LS.sort!=='def'||LS.min>0||LS.era!=='all'||LS.org!=='all';
function lsSort(ids){if(LS.sort==='def')return ids;const g=id=>get(id)||{},ts=id=>(S.ts&&S.ts[id])||0,yr=id=>parseInt(g(id).y)||0,rt=id=>+g(id).r||0;
  const f={new:(a,b)=>ts(b)-ts(a),old:(a,b)=>ts(a)-ts(b),rd:(a,b)=>rt(b)-rt(a),ra:(a,b)=>rt(a)-rt(b),yd:(a,b)=>yr(b)-yr(a),ya:(a,b)=>yr(a)-yr(b),
    az:(a,b)=>String(g(a).t||'').localeCompare(String(g(b).t||''),UI.lang),fam:(a,b)=>sc(g(b))-sc(g(a))}[LS.sort];
  return f?[...ids].sort(f):ids}
function lsBar(){const o=(id,v,cur,l)=>`<option value="${v}"${String(cur)===String(v)?' selected':''}>${l}</option>`;
  const so=[['def',tab==='q'?T('s_def_q'):T('s_def')],['new',T('s_new')],['old',T('s_old')],['rd',T('s_rd')],['ra',T('s_ra')],['yd',T('s_yd')],['ya',T('s_ya')],['az',T('s_az')],['fam',T('s_fam')]];
  const og=[['all',T('o_all')],['en',T('o_en')],['hi',T('o_hi')],['ja',T('o_ja')],['ko',T('o_ko')],['fr',T('o_fr')],['ot',T('o_ot')]];
  return`<div class="lsb"><div class="lsr1"><label class="lsl">⇅<select id="lsort">${so.map(([v,l])=>o(0,v,LS.sort,l)).join('')}</select></label><button id="lview" title="${T(LS.view==='grid'?'listV':'gridV')}" aria-label="${T(LS.view==='grid'?'listV':'gridV')}">${LS.view==='grid'?'☰':'▦'}</button></div><label class="lsl">★<select id="lmin">${[0,6,7,7.5,8].map(v=>o(0,v,LS.min,v?v+'+':T('anyRating'))).join('')}</select></label><label class="lsl">📅<select id="lera">${ERAS().map(([v,l])=>o(0,v,LS.era,l)).join('')}</select></label><label class="lsl">🌍<select id="lorg">${og.map(([v,l])=>o(0,v,LS.org,l)).join('')}</select></label>${lsActive()?`<button id="lrst">✕ ${T('lReset')}</button>`:''}</div>`}
function lsBind(){const ch=(id,k,num)=>{const e=$('#'+id);if(e)e.onchange=()=>{LS[k]=num?+e.value:e.value;LS.more=60;lsSave();render()}};
  {const vb=$('#lview');if(vb)vb.onclick=()=>{LS.view=LS.view==='grid'?'list':'grid';lsSave();render()}}ch('lsort','sort');ch('lmin','min',1);ch('lera','era');ch('lorg','org');
  const r=$('#lrst');if(r)r.onclick=()=>{LS.sort='def';LS.min=0;LS.era='all';LS.org='all';LS.more=60;lsSave();render()};
  const m=$('#lmore');if(m){m.onclick=()=>{LS.more+=60;const y=scrollY;render();scrollTo(0,y)};
    if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();m.click()}},{rootMargin:'600px'});io.observe(m)}}}
const st220=document.createElement('style');st220.textContent='.lsb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:0 0 10px}.lsl{display:flex;align-items:center;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:0 0 0 10px;font-size:14px;min-width:0}.lsl select{flex:1;min-width:0;border:0;background:transparent;color:var(--fg);padding:10px 8px 10px 0;font-size:13.5px}.lsb button{grid-column:1/-1;padding:8px;border-radius:12px;font-size:13px}.lsh{font-size:12px;color:var(--mut);margin:0 2px 8px}@media(min-width:700px){.lsb{grid-template-columns:repeat(4,minmax(0,1fr))}}';document.head.appendChild(st220);
function renderLists(){const all=lsSort(listIds(tab).filter(i=>{const x=get(i);return pass(x)&&matchQ(x)&&lsOk(x)})),dr=tab==='q'&&LS.sort==='def',items=all.slice(0,LS.more);
  main.innerHTML=`<div class="tabs">${Object.keys(TABN).map(k=>`<button class="${tab===k?'on':''}" data-tab="${k}">${TABN[k]} (${listIds(k).length})</button>`).join('')}</div>`+lsBar()+(dr&&items.length&&LS.view!=='grid'?`<div class="hint" style="margin:0 0 8px">${T('dragHint')}</div>`:tab==='q'&&items.length?`<div class="lsh">${T('sortHint')}</div>`:'')+(items.length?(LS.view==='grid'?`<div class="lgrid">${items.map((id,n)=>{const x=get(id),v=shown(x),fv=S.fav&&S.fav[id];return`<div class="tile" data-menu="${id}" style="background:${bg(x.t)}" title="${esc(v.t)}">${img(v,1)}<span class="tt">${esc(v.t)}</span>${dr?`<b class="tr">${n+1}</b>`:''}${fv?'<i class="tf">❤</i>':''}<span class="ty">★ ${(+v.r||0).toFixed(1)}</span></div>`}).join('')}</div>`:items.map((id,n)=>{const x=get(id),fv=S.fav&&S.fav[id],v=shown(x);
   const a=(dr?`<button data-m="-1" data-id="${id}">▲</button><button data-m="1" data-id="${id}">▼</button><button data-m="top" data-id="${id}">⤒</button>`:'')+`<button data-fav="${id}" title="${T('favT')}" class="${fv?'fv':''}">${fv?'❤':'♡'}</button><button data-menu="${id}" title="${T('moveT')}">⋯</button>`;
   const sl=tab==='f'?` · ${S.s[id]?TABN[S.s[id]]:T('notInList')}`:'';
   return`<div class="row">${dr?`<div class="rank hd" data-hd="${id}">≡<br>${n+1}</div>`:''}<div class="th${dr?' hd':''}"${dr?` data-hd="${id}"`:''} style="background:${bg(x.t)}">${img(v,1)}</div><div class="info"><b>${v.t}</b><em class="t2" data-en="${v.id}">${v.t2||''}</em><span>${TK[x.k]}${x.seasons?' · '+T(x.fr?'parts':'seas',x.seasons.length):''} · ${v.y}${sl} · <span class="rt">★ ${v.r.toFixed(1)}</span> ${v.rs}<br>${x.g.join(', ')}</span>${seaSel(x)}</div><div class="act">${a}</div></div>`}).join(''))+(all.length>items.length?`<button id="lmore" class="mb" style="text-align:center">${T('more',all.length-items.length)}</button>`:''):`<div class="empty">${sq.trim()||LS.min>0||LS.era!=='all'||LS.org!=='all'?T('noMatch'):T('nothing')}</div>`);
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;LS.more=60;render()});
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;move(b.dataset.id,m==='top'?'top':+m)});
  document.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav));
  document.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>openMenu(b.dataset.menu));
  bindDrag();lsBind();items.slice(0,15).forEach(i=>ensureMeta(shown(get(i))))}

let stab='gen',prevView='swipe';
function openSet(t){if(view!=='set')prevView=view;if(t)stab=t;view='set';render()}
const TMDBBOX=()=>SHARED_KEY?'':`<div class="box"><b>${T('tmdbT')}</b><br>${T('tmdbP')}<br><br><input id="key" placeholder="${T('tmdbPh')}" value="${esc(S.key||'')}" style="width:100%" dir="ltr"><br><br><button id="b5">${T('loadT')}</button></div>`;
const YTBOX=()=>(typeof SW_YT_KEY==='string'&&SW_YT_KEY.trim())?`<div class="box"><b>📱 ${T('ytT')}</b><br>${T('ytShared')}<br><br><button id="ytx">${T('ytTest')}</button><div id="ytm" class="ytm"></div></div>`:`<div class="box"><b>📱 ${T('ytT')}</b><br>${T('ytP')}<br><br><input id="ytk" placeholder="${T('ytPh')}" value="${esc(S.ytk||'')}" style="width:100%" dir="ltr"><br><br><button id="ytb" class="on">${T('ytSave')}</button> <button id="ytx">${T('ytTest')}</button><div id="ytm" class="ytm"></div></div>`;
async function ytTest(){const m=$('#ytm');if(!m)return;if(!YTK()){m.className='ytm bad';m.textContent=T('yr_inv');return}m.className='ytm';m.textContent=T('ytTesting');
  try{await yt('search?part=snippet&type=video&maxResults=1&q=trailer');m.className='ytm ok';m.textContent=T('ytOk')}
  catch(e){m.className='ytm bad';m.innerHTML=esc(ytWhy(e))+(e&&e.msg?`<br><small dir="ltr">Google: ${esc(e.msg)}</small>`:'')}}
function renderSet(){const seg=[['gen','🎛 '+T('sGen')],['data','💾 '+T('sData')],['about','ℹ️ '+T('sAbout')]];
  let h=`<div class="sth"><button id="sback">${RTL()?'→':'←'} ${T('back')}</button><h2>${T('settings')}</h2></div><div class="tabs stabs">${seg.map(([k,l])=>`<button class="${stab===k?'on':''}" data-st="${k}">${l}</button>`).join('')}</div>`;
  const opt=(n,v,l,sub)=>`<button class="${UI[n]===v?'on':''}" data-ui="${n}" data-v="${v}">${l}${sub?`<small>${sub}</small>`:''}</button>`;
  if(stab==='gen')h+=`<div class="box"><b>${T('appear')}</b><div class="seg">${opt('theme','auto','🌓 '+T('th_auto'),T('th_autoP'))}${opt('theme','light','☀️ '+T('th_light'))}${opt('theme','dark','🌙 '+T('th_dark'))}</div></div>
    <div class="box"><b>${T('lang')}</b><div class="seg">${opt('lang','en','English')}${opt('lang','fr','Français')}${opt('lang','ar','العربية')}</div></div>`+helpBox()+shareBox();
  else if(stab==='data')h+=syncBox()+backupBox()+TMDBBOX()+YTBOX();
  else{const n=Object.values(S.s).filter(Boolean).length,f=x=>Number(x).toLocaleString(UI.lang),news=(I18N[UI.lang]||I18N.en).news;
    const row=(k,v)=>`<div class="abr"><span>${k}</span><b>${v}</b></div>`;
    h+=`<div class="box abt"><div class="abh"><img src="icon-192.png" alt=""><div><b>Swipe<span>Watch</span></b><small>${T('appVer')} ${VERSION}</small></div></div>
      ${row(T('appVer'),VERSION)}${row(T('catVer'),typeof CATALOG_VERSION!=='undefined'?CATALOG_VERSION:'?')}${row(T('edition'),FRIENDS?T('ed_fr'):T('ed_own'))}${row(T('titlesLoaded'),f(Object.keys(M).length))}${row(T('inYour'),f(n))}</div>
      <div class="box"><b>${T('whatsNew',VERSION)}</b><ul>${news.map(x=>`<li>${x}</li>`).join('')}</ul></div>
      <div class="box">${T('aboutP',f(ANIME.length))}</div>`}
  main.innerHTML=h;
  const g=(i,fn)=>{const e=$('#'+i);if(e)e.onclick=fn};bindSync(g);g('b1',()=>linkFile(0));g('b2',()=>linkFile(1));g('b3',exportF);g('b4',importF);
  g('b5',()=>{S.key=$('#key').value.trim();save();loadTMDB(125);view='swipe';render()});
  g('ytb',()=>{S.ytk=$('#ytk').value.trim().replace(/\s+/g,'');save();FD.key='';FD.trailers=0;SH={};shSave();ytTest()});g('ytx',()=>{const i=$('#ytk');if(i&&i.value.trim()&&i.value.trim()!==S.ytk){S.ytk=i.value.trim().replace(/\s+/g,'');save();FD.key=''}ytTest()});g('sback',()=>{view=prevView==='set'?'swipe':prevView;render()});
  document.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{stab=b.dataset.st;render()});
  document.querySelectorAll('[data-ui]').forEach(b=>b.onclick=()=>setUI(b.dataset.ui,b.dataset.v))}
function setUI(n,v){UI[n]=v;try{localStorage.setItem('swipewatch-ui',JSON.stringify(UI))}catch(e){}applyUI();render()}
const stUI=document.createElement('style');document.head.appendChild(stUI);
stUI.textContent=':root[data-theme=dark]{color-scheme:dark;--bg:#0e0f14;--card:#181a22;--fg:#f4f5f8;--mut:#9aa0b0;--line:#2a2d3a}:root[data-theme=light]{color-scheme:light;--bg:#f3f4f8;--card:#fff;--fg:#14151c;--mut:#667;--line:#dfe1ea}'+
 '#cog{border-radius:50%;width:38px;height:38px;padding:0;display:grid;place-items:center;font-size:18px;flex:none}#cog.on{background:var(--acc);border-color:var(--acc);color:#fff}'+
 '.sth{display:flex;align-items:center;gap:12px;margin:0 0 10px}.sth h2{margin:0;font-size:20px}.sth button{border-radius:99px;padding:7px 14px;font-weight:600}'+
 '.stabs{margin-bottom:12px}.seg{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.seg button{flex:1 1 90px;padding:11px 10px;border-radius:14px;font-weight:600;font-size:14px}.seg button small{display:block;font-weight:400;font-size:11px;opacity:.8;margin-top:2px}.seg button.on{background:linear-gradient(135deg,var(--acc),#a583ff);border-color:transparent;color:#fff}'+
 '.abh{display:flex;gap:14px;align-items:center;margin-bottom:12px}.abh img{width:56px;height:56px;border-radius:14px}.abh b{font-size:20px;display:block}.abh b span{color:var(--acc)}.abh small{color:var(--mut)}.abr{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid var(--line)}.abr span{color:var(--mut)}.abt{font-size:14px}.box ul{margin:8px 0 0;padding-inline-start:20px}.box li{margin:4px 0}'+
 '[dir=rtl] .info .t2,[dir=rtl] .info b{direction:ltr;text-align:right}[dir=rtl] #st{direction:rtl}';
const cog=document.createElement('button');cog.id='cog';cog.textContent='⚙';HDR.appendChild(cog);cog.onclick=e=>{e.stopPropagation();if(view==='set'){view=prevView==='set'?'swipe':prevView;render()}else openSet()};
function applyUI(){const r=document.documentElement;if(UI.theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',UI.theme);
  const dk=UI.theme==='dark'||(UI.theme==='auto'&&!!window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches),m=document.querySelector('meta[name=theme-color]');if(m)m.content=dk?'#0e0f14':'#f3f4f8';
  r.lang=UI.lang;r.dir=RTL()?'rtl':'ltr';
  Object.assign(TABN,{q:T('t_q'),w:T('t_w'),n:T('t_n'),f:T('t_f'),d:T('t_d')});Object.assign(TK,{M:T('k_M'),T:T('k_T'),A:T('k_A')});
  $('#n-swipe').textContent='🎬 '+T('swipe');$('#n-lists').textContent='📚 '+T('lists');npk.textContent='🎲 '+T('pick');nfd.textContent='🔥 '+T('feed');
  sqEl.placeholder=T('search');ftog.title=T('filters');cog.title=T('settings');$('#undo').title=T('undo');
  tour.innerHTML=`<div class="tx r"><b>→</b><span>${T('w')}</span></div><div class="tx l"><b>←</b><span>${T('n')}</span></div><div class="tx d"><span>${T('q')}</span><b>↓</b></div><div class="tc"><div class="tcard"><i></i></div><h3>${T('tourH')}</h3><p>${T('tourP')}</p><em>${T('tourGo')}</em></div>`;
  toast.innerHTML=T('toast')}
{const ns=$('#n-set');if(ns)ns.remove()}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(UI.theme==='auto')applyUI()})}catch(e){}
/* ---- Pick: random chooser from your lists (2.18) ---- */
const PK={src:{n:1,q:0},min:0,era:'all',rnd:{},cur:null,more:20,dir:0};
try{const o=JSON.parse(localStorage.getItem('swipewatch-pick')||'{}');if(o.src)PK.src=o.src;if(o.min!=null)PK.min=+o.min;if(o.era)PK.era=o.era}catch(e){}
const pkSave=()=>{try{localStorage.setItem('swipewatch-pick',JSON.stringify({src:PK.src,min:PK.min,era:PK.era}))}catch(e){}};
const ERAS=()=>[['all',T('anyYear')],['2020',T('e20')],['2010',T('e10')],['2000',T('e00')],['1990',T('e90')],['old',T('before90')]];
const eraOk=y=>{y=parseInt(y)||0;if(PK.era==='all')return true;if(PK.era==='old')return y>0&&y<1990;return y>=+PK.era&&y<+PK.era+10};
function pkPool(anyType){const ids=[];for(const k of['n','q'])if(PK.src[k])for(const i of listIds(k))if(!ids.includes(i))ids.push(i);
  return ids.filter(i=>{const x=get(i);return x&&x.g&&(anyType?(fg==='all'||x.g.includes(fg)):pass(x))&&(+x.r||0)>=PK.min&&eraOk(x.y)})
    .map(i=>{if(PK.rnd[i]==null)PK.rnd[i]=Math.random();return i}).sort((a,b)=>PK.rnd[a]-PK.rnd[b])}
function pkGo(id,d){PK.cur=id;PK.dir=d||0;render();if(!d)scrollTo({top:0,behavior:'smooth'})}
function renderPick(){const pool=pkPool();let i=pool.indexOf(PK.cur);if(i<0){i=0;PK.cur=pool[0]||null}
  const src=(k,l)=>`<button class="${PK.src[k]?'on':''}" data-pks="${k}">${l} (${listIds(k).length})</button>`;
  let h=`<div class="pkh"><div class="pkt">${T('pkTitle')}</div><div class="pkf"><span class="pkfl">${T('from')}</span>${src('n',T('t_n'))}${src('q',T('t_q'))}</div>
  <div class="pkf"><select id="pkmin">${[0,6,7,7.5,8].map(v=>`<option value="${v}"${PK.min===v?' selected':''}>${v?'★ '+v+'+':T('anyRating')}</option>`).join('')}</select><select id="pkera">${ERAS().map(([k,l])=>`<option value="${k}"${PK.era===k?' selected':''}>${l}</option>`).join('')}</select><button id="pksh" class="on">${T('shuffle')}</button></div>
  <div class="pkhint">${T('pkHint')}</div></div>`;
  if(!PK.src.n&&!PK.src.q){main.innerHTML=h+`<div class="empty">${T('pkNone')}</div>`;pkBind(pool,i);return}
  if(!pool.length){const raw=(PK.src.n?listIds('n').length:0)+(PK.src.q?listIds('q').length:0);
    main.innerHTML=h+`<div class="empty">${raw?T('pkNoMatch'):T('pkEmpty')}</div>`;pkBind(pool,i);return}
  const x=get(PK.cur),v=shown(x);ensureMeta(v);const isTop=S.s[x.id]==='q'&&S.q[0]===x.id;
  h+=`<div class="pkn">${T('pkPos',i+1,pool.length,TABN[S.s[x.id]]||T('inLists'))}</div>
  <div class="deck pkdeck"><div class="card${PK.dir?' pkin':''}" id="pkcard" style="--pdx:${PK.dir*60}px">${cardHTML(x,true)}</div></div>
  <div class="pkb"><button id="pkp" title="${T('prev')}"${i?'':' disabled'}>‹</button><button id="pkr" title="${T('rnd')}">🎲</button><button id="pkgo" class="on"${isTop?' disabled':''}>${isTop?T('top1'):T('watchNext')}</button><button data-menu="${x.id}" title="${T('moveT')}">⋯</button><button id="pkn" title="${T('next')}"${i<pool.length-1?'':' disabled'}>›</button></div>
  <div class="pkl"><b>${T('allN',pool.length)}</b> <small>${T('tapOne')}</small></div>`+
  pool.slice(0,PK.more).map((id,n)=>{const y=get(id),w=shown(y);return`<div class="row pkrow${id===PK.cur?' cur':''}" data-pk="${id}"><div class="rank">${n+1}</div><div class="th" style="background:${bg(y.t)}">${img(w,1)}</div><div class="info"><b>${esc(w.t)}</b><em class="t2" data-en="${w.id}">${w.t2||''}</em><span>${TK[y.k]}${y.seasons?' · '+T(y.fr?'parts':'seas',y.seasons.length):''} · ${w.y} · <span class="rt">★ ${(+w.r||0).toFixed(1)}</span><br>${y.g.join(', ')}</span></div></div>`}).join('')+
  (pool.length>PK.more?`<button id="pkmore" class="mb" style="text-align:center">${T('more',pool.length-PK.more)}</button>`:'');
  main.innerHTML=h;PK.dir=0;pkBind(pool,i);pool.slice(0,15).forEach(id=>ensureMeta(shown(get(id))))}
function pkBind(pool,i){const g=(s,f)=>{const e=$(s);if(e)e.onclick=f};
  document.querySelectorAll('[data-pks]').forEach(b=>b.onclick=()=>{const k=b.dataset.pks;PK.src[k]=PK.src[k]?0:1;PK.more=20;pkSave();render()});
  const mi=$('#pkmin'),er=$('#pkera');if(mi)mi.onchange=()=>{PK.min=+mi.value;PK.more=20;pkSave();render()};if(er)er.onchange=()=>{PK.era=er.value;PK.more=20;pkSave();render()};
  g('#pksh',()=>{PK.rnd={};PK.cur=null;PK.more=20;PK.dir=1;render()});
  g('#pkp',()=>{if(i>0)pkGo(pool[i-1],-1)});g('#pkn',()=>{if(i<pool.length-1)pkGo(pool[i+1],1)});
  g('#pkr',()=>{if(pool.length<2)return;let j;do j=Math.floor(Math.random()*pool.length);while(j===i);pkGo(pool[j],1)});
  g('#pkgo',()=>{const id=PK.cur,x=get(id);if(!x)return;S.s[id]='q';S.items[id]=x;S.q=[id,...S.q.filter(q=>q!==id)];
    if(!PK.src.q)PK.cur=pool[i+1]||pool[i-1]||null;save();render();st26(T('nowTop',x.t))});
  g('#pkmore',()=>{PK.more+=20;render()});
  document.querySelectorAll('.pkb [data-menu]').forEach(b=>b.onclick=()=>openMenu(b.dataset.menu));
  document.querySelectorAll('[data-pk]').forEach(r=>r.onclick=()=>pkGo(r.dataset.pk,0));
  const el=$('#pkcard');if(!el)return;let sx=0,dx=0,dr=false;
  el.onpointerdown=e=>{if(e.target.closest('button,select'))return;dr=true;sx=e.clientX;dx=0;el.style.transition='none'};
  el.onpointermove=e=>{if(!dr)return;dx=e.clientX-sx;if(Math.abs(dx)>8){el.setPointerCapture&&el.setPointerCapture(e.pointerId);el.style.transform=`translateX(${dx}px) rotate(${dx/30}deg)`}};
  const end=()=>{if(!dr)return;dr=false;if(dx<-80&&i<pool.length-1)pkGo(pool[i+1],1);else if(dx>80&&i>0)pkGo(pool[i-1],-1);else{el.style.transition='transform .2s';el.style.transform=''}dx=0};
  el.onpointerup=end;el.onpointercancel=end}
addEventListener('keydown',e=>{if(view!=='pick'||!$('#pkcard')||(e.target.closest&&e.target.closest('input,select,textarea')))return;const f=RTL()?'ArrowLeft':'ArrowRight',b=RTL()?'ArrowRight':'ArrowLeft';if(e.key===f)$('#pkn').click();else if(e.key===b)$('#pkp').click()});
const npk=document.createElement('button');npk.id='n-pick';$('nav').insertBefore(npk,$('#n-set'));npk.onclick=()=>{view='pick';render()};
const st218=document.createElement('style');st218.textContent='.pkh{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px 14px;margin:0 0 10px}.pkt{font-weight:800;font-size:16px;margin-bottom:4px}.pkf{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px}.pkfl{font-size:13px;color:var(--mut)}.pkf button{padding:6px 12px;border-radius:99px;font-size:13px;font-weight:600}.pkf button.on{background:linear-gradient(135deg,var(--acc),#a583ff);border-color:transparent;color:#fff}.pkf select{flex:1 1 100px;min-width:0}.pkhint{font-size:11.5px;color:var(--mut);margin-top:8px}.pkn{text-align:center;font-size:12px;color:var(--mut);margin:2px 0 8px}.deck.pkdeck{width:min(100%,max(230px,calc((var(--dh) - 175px)*2/3)));touch-action:pan-y}.pkdeck .card{touch-action:pan-y}.pkin{animation:pkin .24s cubic-bezier(.2,.7,.2,1)}@keyframes pkin{from{opacity:0;transform:translateX(var(--pdx))}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.pkin{animation:none}}.pkb{display:flex;justify-content:center;align-items:center;gap:8px;margin:14px 0 20px}.pkb button{min-width:46px;height:46px;border-radius:99px;font-size:18px;font-weight:700;padding:0 12px}.pkb #pkgo{font-size:14px;padding:0 16px;white-space:nowrap}nav button{white-space:nowrap}@media (max-width:430px){nav{gap:4px;padding:8px 6px}nav button{padding:11px 4px;font-size:13.5px}}.pkb button:disabled{opacity:.4;cursor:default}.pkl{margin:4px 2px 8px;font-size:14px}.pkl small{color:var(--mut)}.pkrow{cursor:pointer}.pkrow.cur{border-color:var(--acc);box-shadow:0 0 0 1px var(--acc)}@media (max-width:380px){.pkb{gap:5px}.pkb button{min-width:40px;height:42px;padding:0 9px}.pkb #pkgo{font-size:13px;padding:0 11px}}';document.head.appendChild(st218);
/* ===== 2.21: "If you liked this…" recommendations + 🔥 For you trailer feed ===== */
async function ani(q,v){for(let t=0;t<3;t++){try{const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:q,variables:v})});
  if(r.status===429){await sleep(6000);continue}const j=await r.json();return j.data||null}catch(e){return null}}return null}
const slimT=x=>{const o={};CF.forEach(f=>{if(x[f]!==undefined)o[f]=x[f]});return o};
const canon=id=>SMAP[id]&&SMAP[id]!==id?SMAP[id]:id;
/* TMDB Japanese animation duplicates the anime catalogue: move swipes over to the anime card */
let jaFix={};try{jaFix=JSON.parse(localStorage.getItem('swipewatch-jafix')||'{}')}catch(e){}
const isJA=id=>{if(id[0]!=='t')return false;if(JA.has(id))return true;const it=S.items[id];return!!(it&&it.g&&it.g.includes('Animation')&&(it.ol==='ja'||/[\u3040-\u30ff\u4e00-\u9fff]/.test(it.t||'')))};
let jaBusy=false;
async function fixJA(){if(jaBusy)return;const ids=Object.keys(S.s).filter(i=>S.s[i]&&!jaFix[i]&&isJA(i));if(!ids.length)return;jaBusy=true;const n0=cleanedN;
  for(let i=0;i<ids.length;i+=10){const b=ids.slice(i,i+10),vars={},defs=[],qs=[];
    b.forEach((id,j)=>{const it=get(id)||{};vars['s'+j]=String(it.t2||it.t||'');defs.push('$s'+j+':String');qs.push(`m${j}:Media(search:$s${j},type:ANIME,sort:SEARCH_MATCH){idMal}`)});
    const d=await ani(`query(${defs.join(',')}){${qs.join(' ')}}`,vars);if(!d)break;
    b.forEach((id,j)=>{const m=d['m'+j];jaFix[id]=1;if(!m||!m.idMal)return;const a='a'+m.idMal,to=SMAP[a]||(M[a]?a:null);if(to)mergeInto(id,to)});await sleep(800)}
  try{localStorage.setItem('swipewatch-jafix',JSON.stringify(jaFix))}catch(e){}jaBusy=false;
  if(cleanedN>n0){save();render();st26(T('cleaned',cleanedN))}}
/* recommendations, cached 14 days per title */
let RC={v:1,s:{},it:{},bm:{}};try{const o=JSON.parse(localStorage.getItem('swipewatch-rec')||'null');if(o&&o.v===1)RC=o}catch(e){}
function rcSave(){try{localStorage.setItem('swipewatch-rec',JSON.stringify(RC))}catch(e){try{RC.it={};localStorage.setItem('swipewatch-rec',JSON.stringify(RC))}catch(x){}}}
function rcInject(){for(const id in RC.it)if(!M[id])M[id]=RC.it[id]}
async function tmdbIdFor(x){if(!x||!KEY())return null;if(x.id[0]==='t')return[x.id[1]==='m'?'movie':'tv',x.id.slice(2)];
  if(x.id[0]==='b'){const k=x.k==='M'?'movie':'tv';if(RC.bm[x.id])return[k,RC.bm[x.id]];
    try{const r=await tm(`search/${k}?query=${encodeURIComponent(x.t)}&${k==='movie'?'year':'first_air_date_year'}=${x.y}`);const h=r.results&&r.results[0];if(h){RC.bm[x.id]=h.id;return[k,h.id]}}catch(e){}}return null}
const malOf=x=>x&&(x.mal&&+x.mal?x.mal:(x.seasons&&x.seasons[0]&&x.seasons[0].mal));
async function recsFor(id){id=canon(id);const c=RC.s[id];if(c&&Date.now()-c.ts<14*864e5)return c.r;const x=get(id);if(!x)return[];let r=[];
  try{if(x.k==='A'){const mal=malOf(x);if(mal){const d=await ani('query($m:Int){Media(idMal:$m,type:ANIME){recommendations(perPage:15,sort:RATING_DESC){nodes{mediaRecommendation{idMal}}}}}',{m:+mal});
      r=((d&&d.Media&&d.Media.recommendations&&d.Media.recommendations.nodes)||[]).map(n=>n.mediaRecommendation&&n.mediaRecommendation.idMal).filter(Boolean).map(m=>canon('a'+m)).filter(i=>M[i])}}
    else{const t=await tmdbIdFor(x);if(t){const d=await tm(`${t[0]}/${t[1]}/recommendations`);
      (d.results||[]).forEach(z=>{const ret=addTM(z,t[0]),nid='t'+t[0][0]+z.id;if(ret&&M[nid]){r.push(nid);if(ret===2)RC.it[nid]=slimT(M[nid])}})}}}
  catch(e){return c?c.r:[]}
  r=[...new Set(r)].filter(i=>i!==id).slice(0,20);RC.s[id]={ts:Date.now(),r};rcSave();return r}
function seeds(){const out=[],add=(id,w)=>{id=canon(id);if(!get(id))return;const e=out.find(o=>o.id===id);if(e)e.w=Math.max(e.w,w);else out.push({id,w})};
  Object.keys(S.fav||{}).filter(i=>S.fav[i]).forEach(i=>add(i,3));
  Object.keys(S.s).filter(i=>S.s[i]==='w').sort((a,b)=>((S.ts||{})[b]||0)-((S.ts||{})[a]||0)).slice(0,30).forEach(i=>add(i,2));
  S.q.filter(i=>S.s[i]==='q').slice(0,15).forEach(i=>add(i,1.5));return out.slice(0,45)}
let rcBusy=null;
function buildRecs(){if(rcBusy)return rcBusy;rcBusy=(async()=>{const sd=seeds(),sc2={},why={};
  for(let i=0;i<sd.length;i+=4){const b=sd.slice(i,i+4),res=await Promise.all(b.map(s=>recsFor(s.id).catch(()=>[])));
    b.forEach((s,j)=>res[j].forEach((id,k)=>{const v=s.w*(1-k/25);sc2[id]=(sc2[id]||0)+v;if(!why[id]||v>why[id].v)why[id]={v,s:s.id}}))}
  const out=Object.keys(sc2).filter(id=>M[id]&&!['w','q','d'].includes(S.s[id])).map(id=>({id,s:sc2[id]*(S.s[id]==='n'?.6:1),why:why[id].s})).sort((a,b)=>b.s-a.s);
  rcBusy=null;return out})();return rcBusy}
/* "If you liked X, you might like…" sheet */
function quickSet(id,v){const x=get(id);if(!x)return;S.s[id]=v;S.items[id]=x;S.q=S.q.filter(i=>i!==id);if(v==='q')S.q.push(id);save()}
async function showSimilar(id){id=canon(id);const x=get(id);if(!x)return;let el=$('#simx');if(!el){el=document.createElement('div');el.id='simx';document.body.appendChild(el)}
  el.innerHTML=`<div class="mc"><button id="sxx">✕</button><h3>${T('simT',esc(x.t))}</h3><div id="sxl"><div class="fload"><div class="spin"></div>${T('simLoad')}</div></div></div>`;el.hidden=false;
  el.onclick=e=>{if(e.target===el||e.target.id==='sxx'){el.hidden=true;return}const b=e.target.closest('[data-sa]');
    if(b){const[k,i]=b.dataset.sa.split('|');quickSet(i,k);b.parentNode.querySelectorAll('button').forEach(z=>z.classList.toggle('on',z===b));return}
    const r=e.target.closest('[data-si]');if(r)showSyn(r.dataset.si)};
  const list=(await recsFor(id)).filter(i=>M[i]),L=$('#sxl');if(!L)return;
  L.innerHTML=list.length?list.slice(0,15).map(i=>{const y=get(i),v=shown(y),cur=S.s[i];
    return`<div class="row sr"><div class="th" data-si="${i}" style="background:${bg(y.t)}">${img(v,1)}</div><div class="info" data-si="${i}"><b>${esc(v.t)}</b><em class="t2">${esc(v.t2||'')}</em><span>${TK[y.k]} · ${v.y} · <span class="rt">★ ${(+v.r||0).toFixed(1)}</span> ${v.rs||''}<br>${esc((y.g||[]).slice(0,3).join(', '))}</span></div><div class="act">${['q','w','d'].map(k=>`<button data-sa="${k}|${i}" class="${cur===k?'on':''}" title="${T('m_'+k)}">${{q:'＋',w:'✓',d:'✕'}[k]}</button>`).join('')}</div></div>`}).join('')
    :`<div class="empty">${T('simNone')}</div>`}
/* 🔥 For you: vertical feed of trailers (YouTube embeds, video never covered) */
const FD={ids:[],why:{},vid:{},i:0,key:'',sound:false,gen:0,cands:[],ci:0,filling:0};
try{FD.vid=JSON.parse(localStorage.getItem('swipewatch-vid')||'{}');FD.sound=localStorage.getItem('swipewatch-sound')==='1'}catch(e){}
const vidSave=()=>{try{localStorage.setItem('swipewatch-vid',JSON.stringify(FD.vid))}catch(e){FD.vid={}}};
async function vidFor(id){if(id in FD.vid)return FD.vid[id];const x=get(id);if(!x)return'';let key='';
  try{if(x.k==='A'){const mal=malOf(x),d=mal&&await ani('query($m:Int){Media(idMal:$m,type:ANIME){trailer{id site}}}',{m:+mal}),t=d&&d.Media&&d.Media.trailer;if(t&&t.site==='youtube')key=t.id}
    else{const t=await tmdbIdFor(x);if(t){const d=await tm(`${t[0]}/${t[1]}/videos?include_video_language=${UI.lang},en,null`);
      const vs=(d.results||[]).filter(v=>v.site==='YouTube'&&['Teaser','Trailer','Clip'].includes(v.type)),rk=v=>(v.iso_639_1===UI.lang?0:v.iso_639_1==='en'?10:20)+{Teaser:0,Trailer:1,Clip:2}[v.type]+(v.official?0:5);
      vs.sort((a,b)=>rk(a)-rk(b));if(vs[0])key=vs[0].key}}}catch(e){return''}
  FD.vid[id]=key;vidSave();return key}
async function feedCands(){const r=await buildRecs(),c=[];r.forEach(o=>{if(pass(M[o.id])){c.push(o.id);FD.why[o.id]=o.why}});
  if(c.length<60){const gen={};seeds().forEach(s=>((get(s.id)||{}).g||[]).forEach(g=>gen[g]=(gen[g]||0)+s.w));const top=Object.keys(gen).sort((a,b)=>gen[b]-gen[a]).slice(0,4),have=new Set(c);
    for(const id of order){if(c.length>=200)break;const x=M[id];if(!x||S.s[id]||have.has(id)||!pass(x))continue;if(!top.length||x.g.some(g=>top.includes(g))){c.push(id);have.add(id)}}}
  return c}
function fdSize(){const f=$('#feed');if(f){const n=document.querySelector('nav'),h=Math.max(380,innerHeight-Math.max(0,f.getBoundingClientRect().top)-(n?n.offsetHeight:70)-6);f.style.height=h+'px';f.style.setProperty('--vh',Math.max(240,h-124)+'px')}}
addEventListener('resize',fdSize);
if(!document.querySelector('meta[name=referrer]')){const m=document.createElement('meta');m.name='referrer';m.content='strict-origin-when-cross-origin';document.head.appendChild(m)}
/* ---- 2.22: vertical viral clips (YouTube Shorts) for the For you feed ---- */
const YTK=()=>(typeof SW_YT_KEY==='string'&&SW_YT_KEY.trim())||S.ytk||'';
let SH={};try{SH=JSON.parse(localStorage.getItem('swipewatch-shorts2')||'{}');localStorage.removeItem('swipewatch-shorts')}catch(e){}
const shSave=()=>{try{localStorage.setItem('swipewatch-shorts2',JSON.stringify(SH))}catch(e){SH={}}};
const OFFICIAL=/netflix|hbo|\bmax\b|prime video|amazon mgm|disney|hulu|apple tv|crunchyroll|warner|universal|sony pictures|paramount|peacock|\bfx\b|\bamc\b|bbc|a24|lionsgate|marvel|starz|showtime|adult swim|aniplex|toho|funimation|muse asia|ani-one|canal\+|arte|france tv|tf1|shahid|mbc/i;
const KINDW=/\b(scene|scenes|clip|clips|edit|edits|series|show|season|episode|ep|movie|film|anime|trailer|teaser|netflix|hbo|prime|disney|crunchyroll|moment|moments|tv)\b/;
const BADCAT=new Set(['2','10','15','17','19','20','26','27','28','29']);
const phr=(t,p)=>!!p&&(' '+t+' ').includes(' '+p+' ');
const nrm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&#?\w+;/g,' ').replace(/[^a-z0-9\u0600-\u06ff\u0900-\u097f\u3040-\u9fff]+/g,' ').trim();
const unent=s=>{const t=document.createElement('textarea');t.innerHTML=s||'';return t.value};
const isoS=d=>{const m=/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(d||'')||[];return(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0)};
const fmtV=n=>n>=1e9?(n/1e9).toFixed(1)+'B':n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?Math.round(n/1e3)+'K':String(n);
async function yt(path){let r;try{r=await fetch(`https://www.googleapis.com/youtube/v3/${path}&key=${encodeURIComponent(YTK())}`)}catch(e){throw{yt:'http0',msg:String(e&&e.message||e)}}
  if(!r.ok){let reason='http'+r.status,msg='',det='';try{const j=await r.json(),er=j.error||{};reason=(er.errors&&er.errors[0]&&er.errors[0].reason)||er.status||reason;msg=er.message||'';det=((er.details||[]).find(d=>d.reason)||{}).reason||''}catch(e){}throw{yt:det||reason,msg}}return r.json()}
function ytWhy(e){const r=String(e&&e.yt||''),m=String(e&&e.msg||'');if(/quota|dailyLimit/i.test(r))return T('ytQuota');if(/REFERRER|referer/i.test(r+m))return T('yr_ref');if(/SERVICE_DISABLED|accessNotConfigured|has not been used|is disabled/i.test(r+m))return T('yr_dis');if(/API_KEY_SERVICE_BLOCKED|blocked/i.test(r+m))return T('yr_api');if(/keyInvalid|API_KEY_INVALID|not valid/i.test(r+m))return T('yr_inv');if(/^http0|Failed to fetch|NetworkError/i.test(r+m))return T('yr_net');return T('yr_other',m||r)}
/* Find up to 3 vertical, short, on-topic clips for a title, most viewed first (cached 30 days) */
async function shortsFor(id){const c=SH[id];if(c&&Date.now()-c.ts<30*864e5)return c.v;if(FD.ytOff)return null;const x=get(id);if(!x)return[];
  /* the name people use for the show (English for anime/foreign titles), plus its other name */
  const prim=x.k==='A'?(x.t2||x.t):(x.ol&&x.ol!=='en'&&x.t2?x.t2:x.t),alt=prim===x.t?(x.t2||''):x.t,kind={M:'movie',T:'series',A:'anime'}[x.k]||'';
  const s=await yt(`search?part=snippet&type=video&videoDuration=short&videoEmbeddable=true&safeSearch=moderate&maxResults=30&q=${encodeURIComponent(`"${prim}" ${kind} #shorts`)}`);
  const ids=[...new Set((s.items||[]).map(i=>i.id&&i.id.videoId).filter(Boolean))];let v=[];
  if(ids.length){const d=await yt(`videos?part=snippet,player,statistics,contentDetails&maxHeight=1280&id=${ids.join(',')}`);
    const P=nrm(prim),A=alt&&nrm(alt).length>3&&nrm(alt)!==P?nrm(alt):'',generic=P.split(' ').length<2;
    v=(d.items||[]).map(it=>{const sn=it.snippet||{},p=it.player||{},T=nrm(sn.title),G=nrm((sn.tags||[]).join(' ')),D=nrm(sn.description),C=nrm(sn.channelTitle);
        if(!(+p.embedHeight>+p.embedWidth))return null;                                   // vertical only
        if(isoS(it.contentDetails&&it.contentDetails.duration)>180)return null;            // short only
        if(BADCAT.has(String(sn.categoryId)))return null;                                  // not music, gaming, how-to…
        const has=t=>phr(t,P)||(A&&phr(t,A)),r=has(T)?3:has(G)?2:0;if(!r)return null;     // the show's full name in the title or tags
        const off=OFFICIAL.test(sn.channelTitle||'')||phr(C,P);
        if(generic&&!off&&!KINDW.test(T+' '+G+' '+D))return null;                           // one-word titles need a show/scene word too
        const views=+((it.statistics||{}).viewCount||0);
        return{k:it.id,views,off,ch:unent(sn.channelTitle),tt:unent(sn.title),sc:views*(off?3:1)*(r===3?1.5:1)}})
      .filter(Boolean).sort((a,b)=>b.sc-a.sc).slice(0,3)}
  SH[id]={ts:Date.now(),v};shSave();return v}
function renderFeed(){const vert=!!YTK()&&!FD.trailers,key=ft+'|'+fg+'|'+UI.lang+'|'+vert;
  if(!KEY()){main.innerHTML=`<div class="empty">${T('fdNoKey')}</div>`;return}
  if($('#feed')&&FD.key===key){fdSize();return}
  FD.key=key;FD.n=0;FD.i=0;FD.extra=[];FD.titles=0;FD.nextX=3;FD.vert=vert;FD.ytOff=null;FD.ytErr=null;const gen=++FD.gen;FO=null;
  if(!YTK()&&!FD.trailers){main.innerHTML=`<div class="feed" id="feed"><div class="fload fsetup"><b>📱 ${T('ytT')}</b><span>${T('ytNeed')}</span><input id="ytk2" placeholder="${T('ytPh')}" dir="ltr"><button id="yts2" class="on">${T('ytSave')}</button><button id="ytt2">${T('ytTrailers')}</button><small>${T('ytP')}</small></div></div>`;fdSize();
    $('#yts2').onclick=()=>{const v=$('#ytk2').value.trim();if(!v)return;S.ytk=v;save();FD.key='';render()};$('#ytt2').onclick=()=>{FD.trailers=1;FD.key='';render()};return}
  main.innerHTML=`<div class="feed" id="feed"><div class="fload" id="fload"><div class="spin"></div>${T(vert?'fdLoadingV':'fdLoading')}</div></div>`;fdSize();
  (async()=>{await ytProxy();FD.cands=await feedCands();FD.ci=0;if(gen!==FD.gen)return;await fdFill(gen,3);if(gen!==FD.gen)return;
    const L=$('#fload');if(L)L.remove();const f=$('#feed');if(f&&!FD.n)f.innerHTML=`<div class="fload">${FD.ytOff?esc(ytWhy(FD.ytErr))+`<button class="on" style="margin-top:10px" onclick="openSet('data')">⚙ ${T('ytFix')}</button>`:T('fdEmpty')}</div>`})()}
async function fdFill(gen,ahead){if(FD.filling===gen)return;FD.filling=gen;
  try{while(gen===FD.gen&&FD.n<FD.i+ahead){
      FD.extra=FD.extra.filter(e=>!['w','q','d'].includes(S.s[e.id]));
      if(FD.extra.length&&FD.titles>=FD.nextX){FD.nextX=FD.titles+3;const e=FD.extra.shift();fdAppend(e.id,e.c);continue}
      if(FD.ci>=FD.cands.length){if(!FD.extra.length)break;const e=FD.extra.shift();fdAppend(e.id,e.c);continue}
      const id=FD.cands[FD.ci++];if(['w','q','d'].includes(S.s[id]))continue;
      if(FD.vert){let cl;try{cl=await shortsFor(id)}catch(err){FD.ytOff=err&&err.yt||'error';FD.ytErr=err;if(FD.n){const f=$('#feed');if(f&&!$('#ytoff')){const d=document.createElement('div');d.id='ytoff';d.className='fload';d.textContent=ytWhy(FD.ytErr);f.appendChild(d)}}continue}
        if(gen!==FD.gen)break;if(!cl||!cl.length)continue;FD.titles++;fdAppend(id,cl[0]);cl.slice(1).forEach(c=>FD.extra.push({id,c}))}
      else{const k=await vidFor(id);if(gen!==FD.gen)break;if(k){FD.titles++;fdAppend(id,{k,h:1})}}
      const L=$('#fload');if(L&&FD.n)L.remove()}}
  finally{if(FD.filling===gen)FD.filling=0}}
function fdAppend(id,c){const f=$('#feed');if(!f)return;const x=get(id),v=shown(x),w=FD.why[id],wx=w&&get(w),sec=document.createElement('section'),vert=!c.h;
  sec.className='fc'+(vert?' v':'');sec.dataset.fid=id;sec.dataset.k=c.k;FD.n++;
  const acts=`<button data-fa="q">＋<small>${T('fWant')}</small></button><button data-fa="w">✓<small>${T('fSeen')}</small></button><button data-fa="d">✕<small>${T('fNo')}</small></button><button data-fa="sim">✨<small>${T('fSim')}</small></button><button data-fa="snd">${FD.sound?'🔊':'🔇'}<small>${T('fSound')}</small></button>`;
  const info=`<div class="fi"><div class="fwhy">${wx?T('because',esc(wx.t)):T('popularPick')}</div><h3>${esc(v.t)}</h3><p>${TK[x.k]} · ${v.y} · ★ ${(+v.r||0).toFixed(1)} ${v.rs||''}${vert?'':' · '+esc((x.g||[]).slice(0,3).join(', '))}</p>${vert?`<div class="fclip">★ ${(+v.r||0).toFixed(1)} · ${c.off?'✔ ':''}${T('clipOf',esc(c.ch||'YouTube'))} · ${T('views',fmtV(c.views||0))}</div>`:`<div class="fsyn" data-sy="${v.id}">${esc(sn(v))}</div>`}<a class="fyt" href="https://www.youtube.com/${vert?'shorts/':'watch?v='}${encodeURIComponent(c.k)}" target="_blank" rel="noopener">${T('ytOpen')}</a></div>`;
  sec.innerHTML=`<div class="fbg" style="background-image:url('${v.th||''}')"></div><div class="fv"><img src="https://i.ytimg.com/vi/${c.k}/hqdefault.jpg" alt="" loading="lazy"><b class="fplay">▶</b></div>${info}<div class="fa">${acts}</div>`;
  f.appendChild(sec);if(!vert)ensureMeta(v);fdObs().observe(sec)}
let FO=null;
function fdObs(){if(FO)return FO;FO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)fdActivate(e.target)}),{root:$('#feed'),threshold:.6});return FO}
let YTP=null;async function ytProxy(){if(YTP!==null)return YTP;if(!/^https?:$/.test(location.protocol)){YTP=false;return YTP}try{const r=await fetch('yt.html',{cache:'no-cache'});YTP=r.ok&&/SwipeWatch player/.test(await r.text())}catch(e){YTP=false}return YTP}
function fdActivate(sec){const all=[...document.querySelectorAll('#feed .fc')];all.forEach(s=>{if(s!==sec){const fr=s.querySelector('iframe');if(fr)fr.remove();s.classList.remove('on')}});
  FD.i=Math.max(0,all.indexOf(sec));fdFill(FD.gen,4);if(sec.querySelector('iframe'))return;
  const k=sec.dataset.k,fr=document.createElement('iframe'),o=/^https?:/.test(location.origin)?'&origin='+encodeURIComponent(location.origin):'';
  fr.referrerPolicy='strict-origin-when-cross-origin';fr.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
  fr.src=YTP?`yt.html?v=${encodeURIComponent(k)}&m=${FD.sound?0:1}`:`https://www.youtube.com/embed/${k}?autoplay=1&mute=${FD.sound?0:1}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&loop=1&playlist=${k}${o}`;
  fr.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';fr.setAttribute('allowfullscreen','');fr.title=(get(sec.dataset.fid)||{}).t||'';
  sec.querySelector('.fv').appendChild(fr);sec.classList.add('on')}
const st222=document.createElement('style');st222.textContent=`
.fdmode header{display:none}.fdmode #feed{margin:-12px -14px 0;border-radius:0}
.fc.v{justify-content:flex-start;align-items:center;gap:6px;padding:8px 8px 10px}
.fc.v .fv{height:var(--vh,70vh);width:auto;aspect-ratio:9/16;max-width:100%;border-radius:14px;flex:none}
.fc.v .fi{width:100%;padding:0 4px;box-sizing:border-box}.fc.v .fwhy{font-size:11px;margin-bottom:1px}.fc.v .fi h3{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fc.v .fi p{display:none}.fc.v .fyt{display:none}
.fwhy.fdone{color:#7dffb0}
.fc.v .fa{width:100%;flex-direction:row;gap:6px}.fc.v .fa button{padding:6px 2px;font-size:17px;gap:1px}.fc.v .fa button small{font-size:9.5px}
.fclip{font-size:12px;color:#ddd;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ytm{margin-top:10px;font-size:13px;line-height:1.45}.ytm.ok{color:#1e9e5a;font-weight:700}.ytm.bad{color:#e0484f}.ytm small{color:var(--mut);word-break:break-word}.fsetup{gap:10px;max-width:340px;margin:0 auto;color:#ddd}.fsetup b{font-size:17px;color:#fff}.fsetup input{width:100%;box-sizing:border-box}.fsetup button{width:100%;padding:11px;border-radius:12px}.fsetup small{font-size:11.5px;line-height:1.45;color:#aaa}
#ytoff{height:auto;padding:30px 20px}
.lsr1{grid-column:1/-1;display:flex;gap:6px}.lsr1 .lsl{flex:1}#lview{flex:none;width:46px;border-radius:12px;font-size:18px;padding:0}
.lsb{grid-template-columns:repeat(3,minmax(0,1fr))}@media(min-width:700px){.lsb{grid-template-columns:repeat(3,minmax(0,1fr))}}.lsb .lsl{padding-left:8px;gap:3px;font-size:13px}.lsb .lsl select{font-size:12.5px;padding-right:0}.lsr1 .lsl select{font-size:13.5px}
.lgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.tile{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18)}.tile img{width:100%;height:100%;object-fit:cover;display:block}
.tile .tt{position:absolute;left:0;right:0;bottom:0;padding:18px 6px 5px;font-size:11px;font-weight:700;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.85));line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.tile .tf{position:absolute;top:5px;right:6px;font-style:normal;font-size:13px;text-shadow:0 1px 4px #000}.tile .tr{position:absolute;top:5px;left:5px;background:rgba(0,0,0,.6);color:#fff;border-radius:8px;padding:1px 6px;font-size:11px;font-weight:700}
.tile .ty{position:absolute;top:5px;right:5px;background:rgba(0,0,0,.55);color:#fff;border-radius:6px;padding:1px 5px;font-size:9.5px;font-weight:700}.tile .tf+.ty{display:none}`;document.head.appendChild(st222);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fa]');if(!b)return;const sec=b.closest('.fc'),id=sec.dataset.fid,a=b.dataset.fa;
  if(a==='snd'){FD.sound=!FD.sound;try{localStorage.setItem('swipewatch-sound',FD.sound?'1':'0')}catch(x){}
    document.querySelectorAll('[data-fa=snd]').forEach(z=>z.firstChild.textContent=FD.sound?'🔊':'🔇');const fr=sec.querySelector('iframe');
    if(fr)try{fr.contentWindow.postMessage(JSON.stringify({event:'command',func:FD.sound?'unMute':'mute',args:[]}),'*')}catch(x){}return}
  if(a==='sim'){showSimilar(id);return}
  quickSet(id,a);sec.querySelectorAll('[data-fa]').forEach(z=>z.classList.toggle('on',z===b));{const w=sec.querySelector('.fwhy');if(w){w.textContent=T('fDone_'+a);w.classList.add('fdone')}}
  const nx=sec.nextElementSibling;if(nx)setTimeout(()=>nx.scrollIntoView({behavior:'smooth'}),350)});
addEventListener('keydown',e=>{if(view!=='feed'||!$('#feed')||(e.target.closest&&e.target.closest('input,select,textarea')))return;const s=document.querySelector('#feed .fc.on');if(!s)return;
  const t=e.key==='ArrowDown'?s.nextElementSibling:e.key==='ArrowUp'?s.previousElementSibling:null;if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}});
const nfd=document.createElement('button');nfd.id='n-feed';$('nav').insertBefore(nfd,$('#n-lists'));nfd.onclick=()=>{view='feed';render()};
const st221=document.createElement('style');st221.textContent=`
.feed{overflow-y:auto;scroll-snap-type:y mandatory;border-radius:18px;overscroll-behavior:contain;scrollbar-width:none;background:#000}.feed::-webkit-scrollbar{display:none}
.fc{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:14px;overflow:hidden;color:#fff;box-sizing:border-box}
.fbg{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(26px) brightness(.42);transform:scale(1.1)}
.fv{position:relative;aspect-ratio:16/9;width:100%;border-radius:14px;overflow:hidden;background:#000;box-shadow:0 10px 30px rgba(0,0,0,.55);flex:none}
.fv img{width:100%;height:100%;object-fit:cover;display:block}.fv iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.fplay{position:absolute;inset:0;display:grid;place-items:center;font-size:42px;text-shadow:0 2px 14px #000}.fc.on .fplay{display:none}
.fi{position:relative;min-height:0}.fwhy{font-size:12px;font-weight:700;color:#cbbcff;margin-bottom:4px}.fi h3{margin:0;font-size:22px;line-height:1.15}.ft2{color:#ddd;font-size:13px;margin-top:2px}
.fi p{margin:6px 0;font-size:13px;color:#ddd}.fsyn{font-size:13px;color:#eee;opacity:.9;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.fa{position:relative;display:flex;gap:6px}.fa button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 2px;border-radius:14px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.22);color:#fff;font-size:18px}
.fa button small{font-size:10.5px;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.fa button.on{background:var(--acc);border-color:var(--acc)}
.fload{height:100%;display:grid;place-content:center;justify-items:center;gap:14px;color:#bbb;text-align:center;padding:24px;font-size:14px}
.spin{width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,255,255,.2);border-top-color:var(--acc);animation:spn 1s linear infinite}@keyframes spn{to{transform:rotate(360deg)}}
#simx .fload{color:var(--mut)}#simx .spin{border-color:var(--line);border-top-color:var(--acc)}
#simx{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:30;display:flex;align-items:flex-end;justify-content:center}#simx[hidden]{display:none}
#simx .mc{background:var(--bg);color:var(--fg);width:100%;max-width:480px;max-height:82vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px 14px;position:relative;box-sizing:border-box}
#simx h3{margin:0 40px 12px 0;font-size:16px}#sxx{position:absolute;top:12px;right:12px;padding:6px 10px}[dir=rtl] #sxx{right:auto;left:12px}[dir=rtl] #simx h3{margin:0 0 12px 40px}
#simx .row [data-si]{cursor:pointer}#simx .act button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
@media (prefers-reduced-motion:reduce){.spin{animation:none}}`;document.head.appendChild(st221);
const VO={swipe:0,feed:1,lists:2,pick:3,set:4};let lastView=null;
main.addEventListener('animationend',()=>main.classList.remove('vin'));
function render(){chips();banner();for(const[k,i]of[['swipe','n-swipe'],['feed','n-feed'],['lists','n-lists'],['pick','n-pick']])$('#'+i).className=view===k?'on':'';cog.classList.toggle('on',view==='set');$('#undo').style.display=view==='set'?'none':'';$('#filters').style.display=view==='set'?'none':'';ftog.style.display=view==='set'?'none':'';if(view==='set')HDR.classList.remove('fopen');sqEl.style.display=view==='lists'?'':'none';main.classList.toggle('sw',view==='swipe');main.classList.toggle('fdv',view==='feed');document.body.classList.toggle('fdmode',view==='feed');
  view==='swipe'?renderSwipe():view==='feed'?renderFeed():view==='lists'?renderLists():view==='pick'?renderPick():renderSet();
  if(lastView!==null&&lastView!==view){main.style.setProperty('--dx',(VO[view]>VO[lastView]?30:-30)+'px');main.classList.remove('vin');void main.offsetWidth;main.classList.add('vin')}lastView=view}
$('#n-swipe').onclick=()=>{view='swipe';render()};$('#n-lists').onclick=()=>{view='lists';render()};
$('#undo').onclick=()=>{const id=S.h.pop();if(!id)return;delete S.s[id];S.q=S.q.filter(i=>i!==id);save();view='swipe';render()};
addEventListener('keydown',e=>{if(view!=='swipe')return;const b={ArrowRight:'w',ArrowLeft:'n',ArrowDown:'q'}[e.key];if(b&&window.SW_FLY&&document.querySelector('#top')){hideTour();window.SW_FLY(b)}else if(!tour.hidden)hideTour()});
applyUI();loadCache();rcInject();migrateSeasons();setTimeout(()=>{if(cleanedN)st26(T('cleaned',cleanedN))},1800);resort();if(KEY()&&!tmdbOnce){tmdbOnce=true;loadTMDB(125)}render();autoOpen().then(sync,sync);loadPop();registerSW();
try{if(localStorage.getItem('swipewatch-tour')!=='1')showTour();else flashHint()}catch(e){showTour()}

;(function(){const e=document.createElement('style');e.textContent="\nbody{background:radial-gradient(1100px 480px at 50% -140px,rgba(124,92,255,.24),transparent 70%),var(--bg);background-attachment:fixed}\nheader{padding:10px 2px 12px}\nh1{font-size:22px;font-weight:800;letter-spacing:-.7px}\n#st{flex:1;text-align:center;font-size:11px;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#undo{border-radius:50%;width:38px;height:38px;padding:0;display:grid;place-items:center}\nbutton{transition:transform .15s,background .15s,border-color .15s,box-shadow .15s,color .15s}\nbutton:hover{border-color:var(--acc)}\n.chips{gap:6px;margin:2px 0 10px}\n.chips button{padding:6px 11px;font-size:13px;font-weight:600}\n.chips button.on{background:linear-gradient(135deg,var(--acc),#a583ff);border-color:transparent;box-shadow:0 4px 14px rgba(124,92,255,.4)}\nselect{border-radius:99px;padding:7px 12px}\n.prog{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px 14px;margin:0 0 10px}\n.prog .bar{height:7px}.prog .bar i{background:linear-gradient(90deg,var(--acc),#c4a9ff);border-radius:99px}\n.prog .ph{display:none}.prog{padding:7px 12px;margin:0 0 8px}.prog .bar{height:5px}.prog .pt{font-size:13px;margin-top:5px}.prog .pk{font-size:11.5px;line-height:1.4;margin-top:1px}.prog .pk span{margin-right:10px;white-space:nowrap}\n:root{--nav:60px;--dh:clamp(280px,calc(100vh - 215px),780px);--dh:clamp(280px,calc(100dvh - 215px),780px)}\n.deck{margin:2px auto 0;aspect-ratio:2/3;height:auto!important;width:min(100%,calc(var(--dh)*2/3))}\n@media (max-height:700px){.poster h2{font-size:22px}.poster{padding:16px}.poster p{font-size:12.5px}}\n@media (max-height:600px){.prog .pk{display:none}}\n.hint{display:none}\n#gsel{flex:1 1 92px;min-width:0;max-width:180px}\n@media (max-width:380px){.chips{gap:4px}.chips button{padding:5px 8px;font-size:12px}#gsel{font-size:12px;padding:6px 4px;flex-basis:70px}header{padding-bottom:6px}.prog{padding:5px 10px;margin-bottom:6px}.prog .pk{font-size:10.5px}.btns{margin-top:12px}.btns button{width:58px;height:58px}}\n.card{border-radius:26px;box-shadow:0 24px 54px rgba(0,0,0,.42)}\n.card.back{transform:scale(.93) translateY(16px);opacity:.55}\n.poster{padding:24px}\n.poster::after{background:linear-gradient(180deg,rgba(0,0,0,.38),transparent 26%,transparent 40%,rgba(0,0,0,.93))}\n.poster h2{font-size:30px;font-weight:800;letter-spacing:-.8px}\n.poster p{opacity:.85;font-size:13.5px}\n.type{backdrop-filter:blur(8px);background:rgba(0,0,0,.5)}\n.btns{position:fixed;left:0;right:0;bottom:calc(var(--nav) + 10px + env(safe-area-inset-bottom,0px));margin:0;gap:22px;z-index:4;pointer-events:none}\n.btns button{pointer-events:auto;width:58px;height:58px;border-width:2px;background:var(--card);box-shadow:0 8px 22px rgba(0,0,0,.25);font-size:22px}\n.prog{position:relative;cursor:pointer;padding:6px 12px;margin:0 0 6px}.prog .bar{height:4px}.prog .pt{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-top:5px}.prog .chev{color:var(--mut);transition:transform .2s;font-size:12px}.prog.open .chev{transform:rotate(180deg)}\n.prog .pk{display:none}.prog.open .pk{display:block;position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:7;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 14px;box-shadow:0 14px 30px rgba(0,0,0,.28)}\n.btns button:hover{transform:translateY(-3px) scale(1.07)}\n.btns button[data-d=n]{border-color:var(--r)}.btns button[data-d=q]{border-color:var(--b)}.btns button[data-d=w]{border-color:var(--g)}\n.btns button[data-d=n]:hover{background:var(--r);color:#fff!important}.btns button[data-d=q]:hover{background:var(--b);color:#fff!important}.btns button[data-d=w]:hover{background:var(--g);color:#fff!important}\n.hint{margin-top:12px}\nnav{background:color-mix(in srgb,var(--card) 80%,transparent);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);gap:6px}\nnav button{border:0;background:transparent;color:var(--mut);font-weight:600;padding:11px}\nnav button.on{background:var(--acc);color:#fff;box-shadow:0 4px 14px rgba(124,92,255,.4)}\n.tabs button{font-weight:600}\n.tabs button.on{background:linear-gradient(135deg,var(--acc),#a583ff);border-color:transparent}\n.row{border-radius:18px;padding:10px;transition:border-color .15s,box-shadow .15s}\n.row:hover{border-color:var(--acc);box-shadow:0 6px 20px rgba(0,0,0,.14)}\n.th{width:56px;height:84px;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.25)}\n.info b{font-size:15.5px}\n.box{border-radius:18px;padding:16px 18px}\n.mc{border-radius:22px}\n@media (min-width:900px){\n :root{--dh:clamp(340px,calc(100vh - 215px),780px)}\n .app{max-width:560px;padding-top:8px}\n .chips{gap:8px}.chips button{padding:7px 15px;font-size:14px}\n .btns{margin-top:14px}\n .prog{padding:10px 14px}.prog .bar{height:7px}\n}\n@media (min-width:1200px){\n :root{--dh:clamp(380px,calc(100vh - 170px),820px)}\n header{padding:2px 2px 6px}.chips{margin:0 0 8px}.btns{margin-top:12px}.btns button{width:60px;height:60px}\n .prog{position:fixed;left:calc(50% + 275px);top:130px;width:270px;padding:20px 22px;box-shadow:0 10px 30px rgba(0,0,0,.12)}\n .prog{cursor:default}.prog .chev{display:none}.prog .bar{height:10px}.prog .pt{font-size:14.5px;margin-top:14px}.prog .pk,.prog.open .pk{display:block;position:static;background:none;border:0;box-shadow:none;padding:0;margin-top:10px}.prog .pk span{display:block;margin:0 0 8px;font-size:13px}\n .prog .ph{display:block;margin-top:12px;padding-top:12px;border-top:1px solid var(--line);font-size:12px;color:var(--mut);line-height:1.8}\n}\n\nheader{position:relative;gap:8px}\n#st{min-width:0}\n#ftog{padding:7px 12px;font-size:13px;font-weight:600;border-radius:99px;white-space:nowrap;flex:none}\n#ftog.act{border-color:var(--acc);color:var(--acc)}\nheader #filters{display:none}\nheader.fopen #filters{display:flex;position:absolute;left:0;right:0;top:calc(100% - 4px);z-index:9;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px;margin:0;box-shadow:0 18px 40px rgba(0,0,0,.32)}\n.app{padding-bottom:76px}\nmain.vin{animation:vin .24s cubic-bezier(.2,.7,.2,1)}\n@keyframes vin{from{opacity:0;transform:translateX(var(--dx,0))}to{opacity:1;transform:none}}\n@media (prefers-reduced-motion:reduce){main.vin{animation:none}}\n#tour{position:fixed;inset:0;z-index:50;background:rgba(8,8,18,.84);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;animation:tin .3s ease-out;cursor:pointer}\n#tour[hidden]{display:none}\n@keyframes tin{from{opacity:0}to{opacity:1}}\n#tour .tx{position:absolute;display:flex;align-items:center;gap:10px;font-weight:700;font-size:15px}\n#tour .tx b{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;font-size:26px;border:2px solid currentColor}\n#tour .tx.r{right:18px;top:46%;color:#2ecc71;flex-direction:row-reverse}\n#tour .tx.l{left:18px;top:46%;color:#ff4d6d}\n#tour .tx.d{left:50%;bottom:calc(var(--nav) + 40px);transform:translateX(-50%);color:#3da5ff;flex-direction:column-reverse;gap:8px}\n#tour .tx.r span,#tour .tx.l span{max-width:84px;line-height:1.2;color:#fff}\n#tour .tx.d span{color:#fff}\n#tour .tc{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);text-align:center;width:min(78vw,300px)}\n#tour h3{margin:14px 0 6px;font-size:22px}#tour p{margin:0 0 16px;opacity:.8;font-size:14px;line-height:1.5}#tour em{font-style:normal;font-size:13px;opacity:.7;border:1px solid rgba(255,255,255,.35);padding:6px 14px;border-radius:99px}\n.tcard{position:relative;width:70px;height:100px;margin:0 auto;border-radius:12px;background:linear-gradient(160deg,#7c5cff,#2a1d6b);box-shadow:0 10px 26px rgba(0,0,0,.5);animation:tdemo 2.6s ease-in-out infinite}\n.tcard i{position:absolute;right:-14px;bottom:-14px;width:28px;height:28px;border-radius:50%;background:#fff;opacity:.9;box-shadow:0 0 0 6px rgba(255,255,255,.25)}\n@keyframes tdemo{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(64px) rotate(10deg)}50%{transform:translateX(0) rotate(0)}75%{transform:translateX(-64px) rotate(-10deg)}}\n#toast{position:fixed;left:50%;bottom:calc(var(--nav) + 18px);transform:translate(-50%,12px);background:rgba(15,16,26,.88);color:#fff;padding:9px 16px;border-radius:99px;font-size:12.5px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;z-index:20;backdrop-filter:blur(8px)}\n#toast.show{opacity:1;transform:translate(-50%,0)}\n\nmain.sw{display:flex;flex-direction:column;min-height:calc(100vh - 150px);min-height:calc(100dvh - 150px)}\nmain.sw>.prog{flex:none}\nmain.sw>.deck{margin:auto}\n#gsel{flex:1 1 130px}\n#tour .tc{top:27%}\n#tour .tx.r,#tour .tx.l{top:60%;flex-direction:column;gap:8px;text-align:center;width:96px}\n#tour .tx.r{right:12px}#tour .tx.l{left:12px}\n#tour .tx.r span,#tour .tx.l span{max-width:none}\n#tour .tx.d{bottom:calc(var(--nav) + 26px)}\n@media (min-width:900px){main.sw{min-height:calc(100vh - 160px)}}\n";document.head.appendChild(e)})();
