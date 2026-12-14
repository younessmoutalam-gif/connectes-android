(() => {
  const cfg = window.CONNECTES_CONFIG || {};
  const $ = id => document.getElementById(id);
  const translations = {
    ar:{welcome:"مرحباً بك في عالم التواصل.",signIn:"تسجيل الدخول",signUp:"إنشاء حساب",email:"البريد الإلكتروني",password:"كلمة المرور",logout:"تسجيل الخروج",yourCircle:"دائرتك، اليوم.",littleMoments:"لحظات من الأشخاص الذين تتابعهم.",home:"الرئيسية",search:"بحث",alerts:"الإشعارات",messages:"الرسائل",settings:"الإعدادات",videos:"الفيديوهات",publish:"نشر",communityNote:"شارك لحظة مع دائرتك",loading:"جارٍ التحميل...",discover:"اكتشف أشخاصاً",messageHint:"أدخل البريد الإلكتروني للشخص الذي تريد مراسلته.",send:"إرسال",displayName:"الاسم الظاهر",bio:"نبذة",save:"حفظ",like:"إعجاب",comment:"تعليق",follow:"متابعة",unfollow:"إلغاء المتابعة",noPosts:"لا توجد منشورات بعد.",postPlaceholder:"ما الذي تود مشاركته؟",photo:"صورة",video:"فيديو",document:"مستند",videoHelp:"شاهد الفيديوهات المنشورة وتحكم في التقديم والإرجاع.",myProfile:"ملفي الشخصي",achievements:"إنجازاتي الأسبوعية",privacy:"الخصوصية والأمان",earnings:"الأرباح",editProfile:"تعديل الملف الشخصي",profileHint:"حدّث اسمك ونبذتك وصورتك.",changePhoto:"تغيير الصورة الشخصية",privacyInfo:"يمكنك تغيير كلمة المرور هنا. خيارات الحظر المتقدمة تحتاج إلى إعداد إضافي.",newPassword:"كلمة مرور جديدة",changePassword:"تغيير كلمة المرور",earningsInfo:"قسم الأرباح قيد التجهيز. استقبال الأموال عبر البنوك المغربية أو PayPal يتطلب مزود دفع واتفاقيات تحقق قبل تفعيله.",notActive:"غير مفعّل حالياً",back:"رجوع",posts:"المنشورات",footer:"تواصل باحترام وأمان",weeklyPosts:"منشورات هذا الأسبوع",weeklyLikes:"الإعجابات التي حصلت عليها",followers:"المتابعون",following:"تتابع",share:"مشاركة",viewProfile:"عرض الملف",noVideos:"لا توجد فيديوهات منشورة بعد.",uploading:"جارٍ رفع الملف...",fileTooLarge:"حجم الملف كبير جداً. الحد 50 ميغابايت.",selectFile:"الملف المحدد",noMessages:"لا توجد رسائل بعد.",profileSaved:"تم حفظ الملف الشخصي",passwordChanged:"تم تغيير كلمة المرور"},
    fr:{welcome:"Bienvenue dans votre communauté.",signIn:"Se connecter",signUp:"Créer un compte",email:"E-mail",password:"Mot de passe",logout:"Déconnexion",yourCircle:"Votre cercle, aujourd’hui.",littleMoments:"Les moments des personnes que vous suivez.",home:"Accueil",search:"Recherche",alerts:"Notifications",messages:"Messages",settings:"Paramètres",videos:"Vidéos",publish:"Publier",communityNote:"Partagez un moment avec votre cercle",loading:"Chargement...",discover:"Découvrir des personnes",messageHint:"Saisissez l’e-mail de la personne à contacter.",send:"Envoyer",displayName:"Nom affiché",bio:"Bio",save:"Enregistrer",like:"J’aime",comment:"Commenter",follow:"Suivre",unfollow:"Ne plus suivre",noPosts:"Aucune publication pour le moment.",postPlaceholder:"Que souhaitez-vous partager ?",photo:"Photo",video:"Vidéo",document:"Document",videoHelp:"Regardez les vidéos et contrôlez l’avance et le retour.",myProfile:"Mon profil",achievements:"Mes réussites hebdomadaires",privacy:"Confidentialité et sécurité",earnings:"Revenus",editProfile:"Modifier le profil",profileHint:"Modifiez votre nom, votre bio et votre photo.",changePhoto:"Changer la photo",privacyInfo:"Vous pouvez changer votre mot de passe ici. Le blocage avancé nécessite une configuration supplémentaire.",newPassword:"Nouveau mot de passe",changePassword:"Changer le mot de passe",earningsInfo:"La section des revenus est en préparation. Les paiements par banques marocaines ou PayPal nécessitent un prestataire et des vérifications.",notActive:"Pas encore activé",back:"Retour",posts:"Publications",footer:"Échangez avec respect et sécurité",weeklyPosts:"Publications cette semaine",weeklyLikes:"J’aime reçus",followers:"Abonnés",following:"Abonnements",share:"Partager",viewProfile:"Voir le profil",noVideos:"Aucune vidéo publiée.",uploading:"Téléversement du fichier...",fileTooLarge:"Fichier trop volumineux. Limite : 50 Mo.",selectFile:"Fichier sélectionné",noMessages:"Aucun message pour le moment.",profileSaved:"Profil enregistré",passwordChanged:"Mot de passe modifié"},
    en:{welcome:"Welcome to your community.",signIn:"Sign in",signUp:"Create account",email:"Email",password:"Password",logout:"Log out",yourCircle:"Your circle, today.",littleMoments:"Moments from people you follow.",home:"Home",search:"Search",alerts:"Notifications",messages:"Messages",settings:"Settings",videos:"Videos",publish:"Publish",communityNote:"Share a moment with your circle",loading:"Loading...",discover:"Discover people",messageHint:"Enter the email address of the person you want to message.",send:"Send",displayName:"Display name",bio:"Bio",save:"Save",like:"Like",comment:"Comment",follow:"Follow",unfollow:"Unfollow",noPosts:"No posts yet.",postPlaceholder:"What would you like to share?",photo:"Photo",video:"Video",document:"Document",videoHelp:"Watch published videos and control seeking.",myProfile:"My profile",achievements:"Weekly achievements",privacy:"Privacy and security",earnings:"Earnings",editProfile:"Edit profile",profileHint:"Update your name, bio and photo.",changePhoto:"Change profile photo",privacyInfo:"You can change your password here. Advanced blocking requires additional setup.",newPassword:"New password",changePassword:"Change password",earningsInfo:"The earnings section is being prepared. Payouts through Moroccan banks or PayPal require a payment provider and verification agreements.",notActive:"Not active yet",back:"Back",posts:"Posts",footer:"Connect with respect and care",weeklyPosts:"Posts this week",weeklyLikes:"Likes received",followers:"Followers",following:"Following",share:"Share",viewProfile:"View profile",noVideos:"No videos published yet.",uploading:"Uploading file...",fileTooLarge:"File is too large. Limit is 50 MB.",selectFile:"Selected file",noMessages:"No messages yet.",profileSaved:"Profile saved",passwordChanged:"Password changed"}
  };
  let lang=localStorage.getItem("connectes_lang")||"ar";
  let supabase=null,user=null,authMode="signin",profile=null,selectedMedia=null,currentPublicProfile=null,liveChannel=null,currentConversationId=null,isAdmin=false;
  const BUCKET="connectes-media";
  const tr=k=>(translations[lang]||translations.ar)[k]||k;
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function toast(msg){const el=$("toast");el.textContent=msg;el.style.display="block";setTimeout(()=>el.style.display="none",3200);}
  function applyLanguage(){
    document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$("language").value=lang;
    document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=tr(el.dataset.i18n));
    $("postBody").placeholder=tr("postPlaceholder");
  }
  function showAuth(){$("authView").classList.remove("hidden");$("appView").classList.add("hidden");}
  function showApp(){$("authView").classList.add("hidden");$("appView").classList.remove("hidden");loadProfile();loadFeed();loadMessages();loadAlertBadge();startLiveUpdates();}
  function startLiveUpdates(){
    if(!supabase||!user)return;if(liveChannel){supabase.removeChannel(liveChannel);liveChannel=null;}
    liveChannel=supabase.channel('connectes-live-'+user.id)
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:'owner_id=eq.'+user.id},payload=>{loadAlertBadge();const n=payload.new||{};if('Notification'in window&&Notification.permission==='granted'){new Notification('Connectés',{body:n.activity_kind||'لديك إشعار جديد'});}})
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'private_messages',filter:'recipient_id=eq.'+user.id},()=>{if(!$('messagesView').classList.contains('hidden'))loadMessages();if('Notification'in window&&Notification.permission==='granted')new Notification('Connectés',{body:'وصلتك رسالة جديدة'});})
      .subscribe();
  }
  function setAuthMode(mode){authMode=mode;$("showSignIn").classList.toggle("active",mode==="signin");$("showSignUp").classList.toggle("active",mode==="signup");$("authSubmit").textContent=tr(mode==="signin"?"signIn":"signUp");}
  function avatarUrl(p){return p?.avatar_url||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="40" fill="#eaf2ff"/><circle cx="40" cy="30" r="14" fill="#1769e0"/><path d="M13 76c2-18 12-27 27-27s25 9 27 27" fill="#1769e0"/></svg>');}
  async function ensureProfile(){const {data}=await supabase.from("profiles").select("id").eq("id",user.id).maybeSingle();if(!data){const {error}=await supabase.from("profiles").insert({id:user.id,display_name:user.email?.split("@")[0]||"Connectés user",bio:""});if(error)console.warn(error);}}
  async function setAvatarImages(p){
    const fallback=avatarUrl(null);let url=fallback;
    if(p?.avatar_url){url=await resolveMedia(p.avatar_url)||(/^https?:/i.test(p.avatar_url)?p.avatar_url:fallback);}
    $("navAvatar").src=url;$("profileAvatar").src=url;$("myProfileAvatar").src=url;
  }
  async function loadProfile(){
    if(!user)return;const {data,error}=await supabase.from("profiles").select("*").eq("id",user.id).maybeSingle();if(error){console.warn(error);return;}
    profile=data;$("displayName").value=data?.display_name||user.email?.split("@")[0]||"";$("bio").value=data?.bio||"";$("profileEmail").value=user.email||"";$("profilePhone").value=data?.phone||"";$("myProfileName").textContent=data?.display_name||user.email?.split("@")[0]||"Connectés";$("myProfileBio").textContent=data?.bio||"";
    await setAvatarImages(data);loadMyStats();
  }
  async function optimizeImage(file){
    if(!file||!file.type.startsWith('image/')||file.type==='image/gif'||file.size<700*1024)return file;
    try{const bitmap=await createImageBitmap(file);const scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82));if(!blob||blob.size>=file.size)return file;return new File([blob],file.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg',lastModified:Date.now()});}catch(_){return file;}
  }
  async function uploadFile(file){
    if(!file)return null;if(file.size>50*1024*1024)throw new Error(tr("fileTooLarge"));
    const optimized=await optimizeImage(file);const safe=optimized.name.replace(/[^a-zA-Z0-9._-]/g,"_");const path=`${user.id}/${Date.now()}-${safe}`;
    const {error}=await supabase.storage.from(BUCKET).upload(path,optimized,{cacheControl:"3600",upsert:false,contentType:optimized.type||undefined});
    if(error)throw error;return path;
  }
  async function resolveMedia(path){
    if(!path)return null;if(/^https?:\/\//i.test(path))return path;
    const {data,error}=await supabase.storage.from(BUCKET).createSignedUrl(path,3600);
    if(error){console.warn("Media URL:",error.message);return null;}return data?.signedUrl||null;
  }
  function mediaKind(path){
    const x=String(path||"").split("?")[0].toLowerCase();
    if(/\.(mp4|webm|mov|m4v|ogg)$/.test(x))return"video";
    if(/\.(jpg|jpeg|png|gif|webp|avif|heic)$/.test(x)||x.startsWith("data:image/"))return"image";
    return"document";
  }
  async function mediaMarkup(path){
    if(!path)return"";const url=await resolveMedia(path);if(!url)return`<p class="muted">تعذر عرض الملف المرفق.</p>`;
    const kind=mediaKind(path);if(kind==="image")return`<a href="${esc(url)}" target="_blank" rel="noopener"><img class="post-media" src="${esc(url)}" alt="media"></a>`;
    if(kind==="video")return`<video class="post-media" src="${esc(url)}" controls playsinline preload="metadata"></video>`;
    return`<p><a href="${esc(url)}" target="_blank" rel="noopener" class="quiet">${esc(String(path).split("/").pop()||tr("document"))}</a></p>`;
  }
  async function refreshAdminStatus(){
    if(!user){isAdmin=false;return;}
    const {data,error}=await supabase.rpc("is_connectes_admin");
    isAdmin=!error&&data===true;
    if(error)console.warn("Admin status:",error.message);
  }
  async function hidePost(postId){
    const {error}=await supabase.from("hidden_posts").insert({user_id:user.id,post_id:postId});
    if(error){if(error.code==="23505")return toast("المنشور مخفي بالفعل");return toast("تعذر إخفاء المنشور: "+error.message);}
    toast("تم إخفاء المنشور من صفحتك فقط");await loadFeed();
  }
  async function registerPostViews(posts){
    const ids=(posts||[]).filter(p=>p.owner_id!==user.id).map(p=>p.id);
    if(!ids.length)return {};
    const entries=ids.map(post_id=>({post_id,user_id:user.id}));
    const {error:insertError}=await supabase.from("post_views").upsert(entries,{onConflict:"post_id,user_id",ignoreDuplicates:true});
    if(insertError){console.warn("View tracking:",insertError.message);return {};}
    const {data,error}=await supabase.from("post_views").select("post_id").in("post_id",ids);
    if(error){console.warn("View counts:",error.message);return {};}
    const counts={};(data||[]).forEach(v=>{counts[v.post_id]=(counts[v.post_id]||0)+1;});
    return counts;
  }
  async function loadFeed(targetId="feed",ownerId=null){
    const feed=$(targetId);if(!feed)return;feed.innerHTML=`<p class="muted">${tr("loading")}</p>`;
    let query=supabase.from("posts").select("id,owner_id,body,photo_url,created_at").order("created_at",{ascending:false}).limit(50);
    if(ownerId)query=query.eq("owner_id",ownerId);
    const {data,error}=await query;if(error){feed.innerHTML=`<p class="muted">تعذر تحميل المنشورات: ${esc(error.message)}</p>`;return;}
    let rows=data||[];
    if(targetId==="feed"&&rows.length){
      const {data:hiddenRows,error:hiddenError}=await supabase.from("hidden_posts").select("post_id").eq("user_id",user.id);
      if(!hiddenError){const hiddenIds=new Set((hiddenRows||[]).map(x=>x.post_id));rows=rows.filter(p=>!hiddenIds.has(p.id));}
      else console.warn("Hidden posts:",hiddenError.message);
    }
    if(!rows.length){feed.innerHTML=`<div class="card muted">${tr("noPosts")}</div>`;return;}
    const viewCounts=await registerPostViews(rows);
    const ids=[...new Set(rows.map(p=>p.owner_id))];
    const [{data:profiles},{data:likes},{data:comments}]=await Promise.all([
      supabase.from("profiles").select("id,display_name,avatar_url").in("id",ids),
      supabase.from("likes").select("post_id,owner_id").in("post_id",rows.map(p=>p.id)),
      supabase.from("comments").select("post_id").in("post_id",rows.map(p=>p.id))
    ]);
    const pmap=Object.fromEntries((profiles||[]).map(p=>[p.id,p]));const lmap={},cmap={};
    (likes||[]).forEach(x=>{lmap[x.post_id]=(lmap[x.post_id]||0)+1;});(comments||[]).forEach(x=>{cmap[x.post_id]=(cmap[x.post_id]||0)+1;});
    feed.innerHTML="";
    for(const p of rows){
      const author=pmap[p.owner_id]||{};const liked=(likes||[]).some(x=>x.post_id===p.id&&x.owner_id===user.id);
      const article=document.createElement("article");article.className="post";article.id=`post-${p.id}`;
      const media=await mediaMarkup(p.photo_url);const authorAvatar=author.avatar_url?(await resolveMedia(author.avatar_url)||avatarUrl(null)):avatarUrl(null);
      const own=p.owner_id===user.id;
      const adminDelete=isAdmin&&!own?`<button data-delete-post="${p.id}" data-media="${esc(p.photo_url||"")}" data-admin-delete="1">حذف للجميع · مسؤول</button>`:"";
      const hideButton=targetId==="feed"&&!own?`<button data-hide-post="${p.id}">إخفاء من صفحتي</button>`:"";
      article.innerHTML=`<div class="post-head"><div class="post-author-wrap"><img class="post-author-avatar" src="${esc(authorAvatar)}" alt=""><div class="post-author" data-profile="${p.owner_id}">${esc(author.display_name||"Connectés")}</div></div><div class="post-date">${p.created_at?new Date(p.created_at).toLocaleString():""}</div></div><div class="post-body">${esc(p.body||"")}</div>${media}<div class="post-actions"><button class="${liked?"liked":""}" data-like="${p.id}">${liked?"♥":"♡"} ${tr("like")} · <b>${lmap[p.id]||0}</b></button><button data-share="${p.id}" data-share-body="${esc(p.body||"")}" data-share-media="${esc(p.photo_url||"")}">↗ ${tr("share")}</button>${own?`<button data-edit-post="${p.id}" data-body="${esc(p.body||"")}">تعديل</button><button data-delete-post="${p.id}" data-media="${esc(p.photo_url||"")}">حذف</button>`:`<button data-message-author="${p.owner_id}">✉ ${tr("messages")}</button>`}${hideButton}${adminDelete}<span class="muted">مشاهدة · ${viewCounts[p.id]||0}</span><span class="muted">${tr("comment")} · ${cmap[p.id]||0}</span></div><div class="comments" id="comments-${p.id}"></div><form class="inline-form comment-form" data-post="${p.id}"><input name="body" maxlength="1000" placeholder="${tr("comment")}..." required><button class="quiet" type="submit">${tr("comment")}</button></form>`;
      feed.appendChild(article);loadComments(p.id);
    }
  }
  async function loadComments(postId){
    const el=$(`comments-${postId}`);if(!el)return;const {data,error}=await supabase.from("comments").select("id,owner_id,body,created_at").eq("post_id",postId).order("created_at",{ascending:true}).limit(30);if(error)return;
    const rows=data||[];if(!rows.length)return;const ids=[...new Set(rows.map(x=>x.owner_id))];const {data:ps}=await supabase.from("profiles").select("id,display_name").in("id",ids);const nm=Object.fromEntries((ps||[]).map(x=>[x.id,x.display_name||"Connectés"]));
    el.innerHTML=rows.map(c=>`<div class="comment-line"><b>${esc(nm[c.owner_id]||"Connectés")}:</b> ${esc(c.body)} ${c.owner_id===user.id?`<button class="comment-delete" data-delete-comment="${c.id}">حذف</button>`:""}</div>`).join("");
  }
  async function publishPost(){
    const body=$("postBody").value.trim();if(!body&&!selectedMedia)return toast(tr("postPlaceholder"));
    const btn=$("publishPost");btn.disabled=true;$("uploadMessage").textContent="";
    try{
      let mediaPath=null;if(selectedMedia){$("uploadMessage").textContent=tr("uploading");mediaPath=await uploadFile(selectedMedia);}
      const payload={owner_id:user.id,body,photo_url:mediaPath};
      const {error}=await supabase.from("posts").insert(payload);if(error)throw error;
      $("postBody").value="";clearSelectedFile();$("uploadMessage").textContent="";toast("✓");await loadFeed();
    }catch(e){$("uploadMessage").textContent=e.message||String(e);}finally{btn.disabled=false;}
  }
  function clearSelectedFile(){selectedMedia=null;["imageFile","videoFile","documentFile"].forEach(id=>$(id).value="");$("selectedFile").textContent="";}
  function chooseMedia(file){selectedMedia=file||null;$("selectedFile").textContent=file?`${tr("selectFile")}: ${file.name}`:"";}
  async function saveProfile(){
    const email=$("profileEmail").value.trim().toLowerCase();
    const payload={id:user.id,display_name:$("displayName").value.trim(),bio:$("bio").value.trim(),phone:$("profilePhone").value.trim()};
    const {error}=await supabase.from("profiles").upsert(payload,{onConflict:"id"});
    if(error){$("profileMessage").textContent=error.message;return;}
    profile={...profile,...payload};$("myProfileName").textContent=payload.display_name||user.email||"Connectés";$("myProfileBio").textContent=payload.bio||"";
    if(email&&email!==String(user.email||"").toLowerCase()){
      const {error:emailError}=await supabase.auth.updateUser({email});
      if(emailError){$("profileMessage").textContent="تم حفظ الملف والهاتف، لكن تعذر طلب تغيير البريد: "+emailError.message;return;}
      $("profileMessage").textContent="تم حفظ الملف والهاتف. أرسلنا رسالة تأكيد إلى البريد الجديد؛ افتحها لإتمام التغيير.";
    }else $("profileMessage").textContent=tr("profileSaved");
    await setAvatarImages(profile);
  }
  async function uploadAvatar(file){
    if(!file)return;try{const path=await uploadFile(file);const {error}=await supabase.from("profiles").update({avatar_url:path}).eq("id",user.id);if(error)throw error;profile={...profile,avatar_url:path};await setAvatarImages(profile);toast("✓");}catch(e){toast(e.message||String(e));}
  }
  async function searchPeople(){
    const q=$("searchInput").value.trim();const el=$("searchResults");if(q.length<2){el.innerHTML="";return;}
    const {data,error}=await supabase.from("profiles").select("id,display_name,bio,avatar_url").ilike("display_name",`%${q}%`).limit(20);
    if(error){el.textContent=error.message;return;}
    el.innerHTML=(data||[]).filter(p=>p.id!==user.id).map(p=>`<div class="result-row"><div class="person-link" data-profile="${p.id}"><b>${esc(p.display_name||"Connectés")}</b><div class="muted">${esc(p.bio||"")}</div></div><button class="quiet" data-follow="${p.id}">${tr("follow")}</button></div>`).join("")||`<p class="muted">—</p>`;
  }
  async function loadPublicProfile(id){
    if(!id||id===user.id){switchView("settings");return;}currentPublicProfile=id;switchView("publicProfile");
    const [{data:p,error},{count:followers},{count:following},{count:posts}]=await Promise.all([
      supabase.from("profiles").select("*").eq("id",id).maybeSingle(),
      supabase.from("follows").select("*",{count:"exact",head:true}).eq("followed_id",id),
      supabase.from("follows").select("*",{count:"exact",head:true}).eq("owner_id",id),
      supabase.from("posts").select("id",{count:"exact",head:true}).eq("owner_id",id)
    ]);
    if(error||!p){$("publicName").textContent="—";return;}
    $("publicName").textContent=p.display_name||"Connectés";$("publicBio").textContent=p.bio||"";$("publicAvatar").src=p.avatar_url?(await resolveMedia(p.avatar_url)||avatarUrl(null)):avatarUrl(null);
    $("publicStats").innerHTML=`<span>${tr("followers")}: <b>${followers||0}</b></span><span>${tr("following")}: <b>${following||0}</b></span><span>${tr("posts")}: <b>${posts||0}</b></span>`;
    const {data:rel}=await supabase.from("follows").select("owner_id").eq("owner_id",user.id).eq("followed_id",id).maybeSingle();
    $("publicFollow").dataset.follow=id;$("publicFollow").dataset.following=rel?"1":"0";$("publicFollow").textContent=rel?tr("unfollow"):tr("follow");$("publicFollow").classList.toggle("quiet",!!rel);
    await loadFeed("publicPosts",id);
  }
  async function toggleFollow(id,button){
    const {data:existing,error:readErr}=await supabase.from("follows").select("owner_id").eq("owner_id",user.id).eq("followed_id",id).maybeSingle();if(readErr)return toast(readErr.message);
    let error;if(existing){({error}=await supabase.from("follows").delete().eq("owner_id",user.id).eq("followed_id",id));}else{({error}=await supabase.from("follows").insert({owner_id:user.id,followed_id:id}));}
    if(error)return toast(error.message);if(button){const now=!existing;button.textContent=now?tr("unfollow"):tr("follow");button.dataset.following=now?"1":"0";}toast("✓");
  }
  async function loadAlerts(){
    const {data,error}=await supabase.from("notifications").select("*").eq("owner_id",user.id).order("created_at",{ascending:false}).limit(40);
    $("alertsList").innerHTML=error?`<p class="muted">${esc(error.message)}</p>`:(data||[]).map(n=>`<div class="result-row"><span>${esc(n.activity_kind||"نشاط جديد")} <small class="muted">${n.created_at?new Date(n.created_at).toLocaleString():""}</small></span><button class="quiet" data-delete-notification="${n.id}">حذف</button></div>`).join("")||`<p class="muted">—</p>`;
    if(!error&&data?.some(n=>n.is_read===false)){await supabase.from("notifications").update({is_read:true}).eq("owner_id",user.id).eq("is_read",false);$("alertBadge").classList.add("hidden");}
  }
  async function loadAlertBadge(){const {count,error}=await supabase.from("notifications").select("*",{count:"exact",head:true}).eq("owner_id",user.id).eq("is_read",false);if(!error&&count>0){$("alertBadge").textContent=count>99?"99+":count;$("alertBadge").classList.remove("hidden");}else $("alertBadge").classList.add("hidden");}
  async function loadMessages(){
    if(!user)return;const box=$("messageThread");if(!box)return;box.textContent=tr("loading");
    let query=supabase.from("private_messages").select("id,owner_id,recipient_id,body,created_at");
    if(currentConversationId){query=query.or(`and(owner_id.eq.${user.id},recipient_id.eq.${currentConversationId}),and(owner_id.eq.${currentConversationId},recipient_id.eq.${user.id})`);}
    else query=query.or(`owner_id.eq.${user.id},recipient_id.eq.${user.id}`);
    const {data,error}=await query.order("created_at",{ascending:true}).limit(150);
    if(error){box.textContent="تعذر تحميل الرسائل: "+error.message;return;}if(!data?.length){box.textContent=tr("noMessages");return;}
    box.innerHTML=data.map(m=>{const mine=m.owner_id===user.id;return `<div class="bubble ${mine?"mine":"theirs"}"><div>${esc(m.body)}</div><small>${mine?"أنت":" "}${m.created_at?new Date(m.created_at).toLocaleString():""}</small><button class="message-delete" data-delete-message="${m.id}">حذف</button></div>`;}).join("");box.scrollTop=box.scrollHeight;
  }
  async function sendMessage(e){
    e.preventDefault();const email=$("recipientEmail").value.trim().toLowerCase(),body=$("messageBody").value.trim(),btn=e.submitter;
    if(!body)return;if(!currentConversationId&&!email)return toast('أدخل بريد المستلم أو افتح محادثة من ملفه الشخصي.');
    if(!currentConversationId&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast('تحقق من بريد المستلم.');
    if(btn)btn.disabled=true;
    try{
      let result;
      if(currentConversationId)result=await supabase.from("private_messages").insert({owner_id:user.id,recipient_id:currentConversationId,body});
      else result=await supabase.rpc("send_private_message",{recipient_email:email,message_body:body});
      if(result.error)throw result.error;if(result.data===false)throw new Error('لم يتم إرسال الرسالة. تحقق من بريد المستلم وصلاحيات قاعدة البيانات.');
      $("messageBody").value="";toast("تم إرسال الرسالة");await loadMessages();
    }catch(err){toast('تعذر إرسال الرسالة: '+(err.message||String(err)));}finally{if(btn)btn.disabled=false;}
  }
  async function loadVideos(){
    const box=$("videoFeed");box.innerHTML=`<p class="muted">${tr("loading")}</p>`;
    const {data,error}=await supabase.from("posts").select("id,owner_id,body,photo_url,created_at").not("photo_url","is",null).order("created_at",{ascending:false}).limit(50);
    if(error){box.textContent=error.message;return;}
    const videos=(data||[]).filter(p=>mediaKind(p.photo_url)==="video");if(!videos.length){box.innerHTML=`<p class="muted">${tr("noVideos")}</p>`;return;}const viewCounts=await registerPostViews(videos);
    const ids=[...new Set(videos.map(p=>p.owner_id))];const {data:profiles}=await supabase.from("profiles").select("id,display_name,avatar_url").in("id",ids);const pmap=Object.fromEntries((profiles||[]).map(x=>[x.id,x]));box.innerHTML="";
    for(const p of videos){const url=await resolveMedia(p.photo_url);if(!url)continue;const author=pmap[p.owner_id]||{};const av=author.avatar_url?(await resolveMedia(author.avatar_url)||avatarUrl(null)):avatarUrl(null);const card=document.createElement("div");card.className="video-card";card.innerHTML=`<div class="post-author-wrap"><img class="post-author-avatar" src="${esc(av)}" alt=""><b class="post-author" data-profile="${p.owner_id}">${esc(author.display_name||"Connectés")}</b><small class="post-date">${p.created_at?new Date(p.created_at).toLocaleString():""}</small></div><p>${esc(p.body||"")}</p><video class="post-media" src="${esc(url)}" controls playsinline preload="metadata"></video><div class="video-controls"><small class="muted">مشاهدة · ${viewCounts[p.id]||0}</small><button data-seek="-10">↶ 10s</button><button data-seek="10">10s ↷</button><button data-fullscreen>⛶ ملء الشاشة</button><button data-share="${p.id}" data-share-body="${esc(p.body||"")}" data-share-media="${esc(p.photo_url||"")}">↗ ${tr("share")}</button>${p.owner_id===user.id?`<button data-delete-post="${p.id}" data-media="${esc(p.photo_url||"")}">حذف الفيديو</button>`:""}${isAdmin&&p.owner_id!==user.id?`<button data-delete-post="${p.id}" data-media="${esc(p.photo_url||"")}" data-admin-delete="1">حذف للجميع · مسؤول</button>`:""}</div>`;box.appendChild(card);}
  }
  async function loadMyStats(){
    if(!user)return;const [{count:followers},{count:following}]=await Promise.all([
      supabase.from("follows").select("*",{count:"exact",head:true}).eq("followed_id",user.id),
      supabase.from("follows").select("*",{count:"exact",head:true}).eq("owner_id",user.id)
    ]);
    $("myStats").innerHTML=`<span>${tr("followers")}: <b>${followers||0}</b></span><span>${tr("following")}: <b>${following||0}</b></span>`;
    const since=new Date();since.setDate(since.getDate()-7);
    const [{count:posts},{data:mine}]=await Promise.all([
      supabase.from("posts").select("*",{count:"exact",head:true}).eq("owner_id",user.id).gte("created_at",since.toISOString()),
      supabase.from("posts").select("id").eq("owner_id",user.id).gte("created_at",since.toISOString())
    ]);
    let likes=0;if(mine?.length){const {count}=await supabase.from("likes").select("*",{count:"exact",head:true}).in("post_id",mine.map(p=>p.id));likes=count||0;}
    $("weeklyStats").innerHTML=`<div class="stat-card"><strong>${posts||0}</strong><span>${tr("weeklyPosts")}</span></div><div class="stat-card"><strong>${likes}</strong><span>${tr("weeklyLikes")}</span></div><div class="stat-card"><strong>${followers||0}</strong><span>${tr("followers")}</span></div>`;
  }
  async function logout(){await supabase.auth.signOut();user=null;profile=null;showAuth();}
  function switchView(name){
    document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));const target=$(name+"View");if(target)target.classList.remove("hidden");
    document.querySelectorAll(".navbtn").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
    if(name==="alerts")loadAlerts();if(name==="messages")loadMessages();if(name==="videos")loadVideos();if(name==="settings"){loadProfile();loadMyStats();}if(name==="myProfile"){loadProfile();loadFeed("myProfilePosts",user.id);}
  }
  function switchSettingsPanel(id){
    document.querySelectorAll(".settings-panel").forEach(p=>p.classList.toggle("hidden",p.id!==id));
    document.querySelectorAll(".settings-tab").forEach(b=>b.classList.toggle("active",b.dataset.settings===id));
  }
  async function init(){
    applyLanguage();if(!cfg.supabaseUrl||!cfg.supabaseKey||!window.supabase){$("authMessage").textContent="إعداد الاتصال بقاعدة البيانات غير مكتمل.";return;}
    supabase=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey);
    const {data:{session}}=await supabase.auth.getSession();if(session){user=session.user;await ensureProfile();await refreshAdminStatus();showApp();if(location.hash.includes("type=recovery")){switchView("settings");switchSettingsPanel("privacyPanel");$("securityMessage").textContent="أدخل كلمة المرور الجديدة لإكمال الاستعادة.";}}else showAuth();
    supabase.auth.onAuthStateChange(async(_event,session)=>{user=session?.user||null;if(user){await ensureProfile();await refreshAdminStatus();showApp();}else{isAdmin=false;showAuth();}});
  }
  $("language").addEventListener("change",e=>{lang=e.target.value;localStorage.setItem("connectes_lang",lang);applyLanguage();});
  $("showSignIn").addEventListener("click",()=>setAuthMode("signin"));$("showSignUp").addEventListener("click",()=>setAuthMode("signup"));
  $("authForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const message=$("authMessage"),button=$("authSubmit");
    message.textContent="";
    const email=$("email").value.trim().toLowerCase(),password=$("password").value;
    if(!email||!password){message.textContent="أدخل البريد الإلكتروني وكلمة المرور.";return;}
    button.disabled=true;button.textContent="جارٍ التحقق...";
    try{
      const result=authMode==="signup"?await supabase.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}}):await supabase.auth.signInWithPassword({email,password});
      if(result.error){
        const raw=result.error.message||"";
        if(/invalid login credentials/i.test(raw)) message.textContent="البريد الإلكتروني أو كلمة المرور غير صحيحين. تأكد من البريد المستخدم عند إنشاء الحساب، أو اضغط «نسيت كلمة المرور؟» لإعادة تعيينها.";
        else if(/email not confirmed/i.test(raw)) message.textContent="يجب تأكيد بريدك الإلكتروني أولاً. افتح رسالة التأكيد التي أرسلناها إليك.";
        else message.textContent=raw;
        return;
      }
      if(authMode==="signup"&&!result.data.session){message.textContent="تم إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيده ثم سجّل الدخول.";}
      else{user=result.data.user;await ensureProfile();await refreshAdminStatus();showApp();}
    }catch(err){message.textContent="تعذر الاتصال بخدمة تسجيل الدخول. تحقق من الإنترنت وحاول مجدداً.";console.error(err);}
    finally{button.disabled=false;button.textContent=tr(authMode==="signin"?"signIn":"signUp");}
  });
  $("forgotPassword").addEventListener("click",async()=>{
    const email=$("email").value.trim().toLowerCase(),message=$("authMessage"),button=$("forgotPassword");
    if(!email){message.textContent="اكتب بريدك الإلكتروني أولاً، ثم اضغط نسيت كلمة المرور.";$("email").focus();return;}
    button.disabled=true;message.textContent="جارٍ إرسال رابط استعادة كلمة المرور...";
    try{
      const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
      message.textContent=error?error.message:"إذا كان البريد مسجلاً، فستصلك رسالة تحتوي على رابط لإعادة تعيين كلمة المرور. افحص الوارد والرسائل غير المرغوب فيها.";
    }catch(err){message.textContent="تعذر إرسال رسالة الاستعادة. تحقق من الاتصال وحاول مجدداً.";}
    finally{button.disabled=false;}
  });
  $("settingsLogout").addEventListener("click",logout);$("editMyProfile").addEventListener("click",()=>{switchView("settings");switchSettingsPanel("profilePanel");loadProfile();$("profilePanel").scrollIntoView({behavior:"smooth",block:"start"});window.setTimeout(()=>$("displayName").focus(),250);});$("publishPost").addEventListener("click",publishPost);$("saveProfile").addEventListener("click",saveProfile);$("messageForm").addEventListener("submit",sendMessage);
  $("imageFile").addEventListener("change",e=>chooseMedia(e.target.files[0]));$("videoFile").addEventListener("change",e=>chooseMedia(e.target.files[0]));$("documentFile").addEventListener("change",e=>chooseMedia(e.target.files[0]));$("avatarFile").addEventListener("change",e=>uploadAvatar(e.target.files[0]));
  $("recipientEmail").addEventListener("input",()=>{currentConversationId=null;});
  $("searchInput").addEventListener("input",()=>{clearTimeout(window._searchTimer);window._searchTimer=setTimeout(searchPeople,350);});
  document.querySelectorAll(".navbtn[data-view]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.view==="alerts"&&"Notification"in window&&Notification.permission==="default")Notification.requestPermission().catch(()=>{});switchView(b.dataset.view);}));
  $("quickCreate").addEventListener("click",()=>{$("createMenu").classList.toggle("hidden");});
  $("createPostOption").addEventListener("click",()=>{$("createMenu").classList.add("hidden");$("quickMediaFile").click();});
  $("createLiveOption").addEventListener("click",()=>{$("createMenu").classList.add("hidden");switchView("live");});
  $("liveSetupInfo").addEventListener("click",()=>toast("يلزم ربط مزود بث مباشر قبل بدء بث يشاهده الآخرون."));
  $("quickMediaFile").addEventListener("change",e=>{const file=e.target.files?.[0];if(file){switchView("home");chooseMedia(file);$("postBody").focus();}e.target.value="";});
  document.addEventListener("click",e=>{if(!e.target.closest("#createMenu")&&!e.target.closest("#quickCreate"))$("createMenu").classList.add("hidden");});
  document.querySelectorAll(".settings-tab").forEach(b=>b.addEventListener("click",()=>switchSettingsPanel(b.dataset.settings)));
  $("backFromProfile").addEventListener("click",()=>switchView("search"));
  $("changePassword").addEventListener("click",async()=>{const pw=$("newPassword").value;if(pw.length<6){$("securityMessage").textContent="اكتب كلمة مرور من 6 أحرف على الأقل.";return;}const {error}=await supabase.auth.updateUser({password:pw});$("securityMessage").textContent=error?error.message:tr("passwordChanged");if(!error)$("newPassword").value="";});
  document.addEventListener("click",async e=>{
    const hide=e.target.closest('[data-hide-post]');if(hide){if(!confirm('سيتم إخفاء المنشور من صفحتك فقط، ولن يُحذف من صفحة صاحبه. متابعة؟'))return;await hidePost(hide.dataset.hidePost);return;}
    const del=e.target.closest('[data-delete-post]');if(del){const adminDelete=del.dataset.adminDelete==="1";if(adminDelete&&!isAdmin)return toast('ليست لديك صلاحية المسؤول');if(!confirm(adminDelete?'حذف هذا المنشور نهائياً من الجميع؟':'حذف منشورك نهائياً؟'))return;const postId=del.dataset.deletePost,media=del.dataset.media;const {error}=await supabase.from('posts').delete().eq('id',postId);if(error)return toast(error.message);if(media&&!/^https?:\/\//i.test(media)){const {error:storageError}=await supabase.storage.from(BUCKET).remove([media]);if(storageError)console.warn('تعذر حذف الملف المرفق:',storageError.message);}if(del.closest('#videoFeed'))await loadVideos();else await loadFeed(del.closest('#myProfilePosts')?'myProfilePosts':'feed',del.closest('#myProfilePosts')?user.id:null);toast('تم حذف المنشور نهائياً');return;}
    const delMessage=e.target.closest('[data-delete-message]');if(delMessage){if(!confirm('سيتم حذف هذه الرسالة من المحادثة للطرفين. هل تريد المتابعة؟'))return;const {error}=await supabase.from('private_messages').delete().eq('id',delMessage.dataset.deleteMessage);if(error)return toast(error.message);await loadMessages();toast('تم حذف الرسالة');return;}
    const delComment=e.target.closest('[data-delete-comment]');if(delComment){const {error}=await supabase.from('comments').delete().eq('id',delComment.dataset.deleteComment).eq('owner_id',user.id);if(error)return toast(error.message);const wrap=delComment.closest('.comments');const postId=wrap?.id?.replace('comments-','');if(postId)await loadComments(postId);return;}
    const delNotification=e.target.closest('[data-delete-notification]');if(delNotification){const {error}=await supabase.from('notifications').delete().eq('id',delNotification.dataset.deleteNotification).eq('owner_id',user.id);if(error)return toast(error.message);await loadAlerts();await loadAlertBadge();return;}
    const edit=e.target.closest('[data-edit-post]');if(edit){const next=prompt('عدّل نص المنشور:',edit.dataset.body||'');if(next===null)return;const {error}=await supabase.from('posts').update({body:next.trim()}).eq('id',edit.dataset.editPost).eq('owner_id',user.id);if(error)return toast(error.message);await loadFeed(edit.closest('#myProfilePosts')?'myProfilePosts':'feed',edit.closest('#myProfilePosts')?user.id:null);toast('تم تعديل المنشور');return;}
    const like=e.target.closest("[data-like]");if(like){const postId=like.dataset.like;const {data:old,error:readErr}=await supabase.from("likes").select("owner_id").eq("owner_id",user.id).eq("post_id",postId).maybeSingle();if(readErr)return toast(readErr.message);let result;if(old)result=await supabase.from("likes").delete().eq("owner_id",user.id).eq("post_id",postId);else result=await supabase.from("likes").insert({owner_id:user.id,post_id:postId});if(result.error)return toast(result.error.message);await loadFeed(like.closest("#publicPosts")?"publicPosts":"feed",like.closest("#publicPosts")?currentPublicProfile:null);return;}
    const follow=e.target.closest("[data-follow]");if(follow){await toggleFollow(follow.dataset.follow,follow);return;}
    const person=e.target.closest("[data-profile]");if(person){await loadPublicProfile(person.dataset.profile);return;}
    const share=e.target.closest("[data-share]");if(share){
      const postId=share.dataset.share,body=share.dataset.shareBody||"",mediaPath=share.dataset.shareMedia||"";
      let mediaUrl="";
      if(mediaPath&&!/^https?:\/\//i.test(mediaPath)){
        const {data,error}=await supabase.storage.from(BUCKET).createSignedUrl(mediaPath,604800);
        if(!error)mediaUrl=data?.signedUrl||"";
      }else if(mediaPath)mediaUrl=mediaPath;
      const isPublicWeb=location.protocol==="https:"&&!/^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
      const postUrl=isPublicWeb?location.origin+location.pathname+"#post-"+postId:"";
      const shareText=["Connectés",body,mediaUrl,postUrl].filter(Boolean).join("\n\n");
      try{
        if(mediaUrl&&navigator.share&&navigator.canShare&&typeof File!=="undefined"){
          try{
            const response=await fetch(mediaUrl);if(!response.ok)throw new Error("تعذر تنزيل الملف للمشاركة");
            const blob=await response.blob();
            const filename=(mediaPath.split("/").pop()||"connectes-media").split("?")[0];
            const file=new File([blob],filename,{type:blob.type||"application/octet-stream"});
            if(navigator.canShare({files:[file]})){await navigator.share({title:"Connectés",text:body,files:[file]});return;}
          }catch(fileError){console.warn("Media attachment share fallback:",fileError);}
        }
        if(window.ConnectesShare?.share){await window.ConnectesShare.share({title:"Connectés",text:shareText,url:postUrl||mediaUrl,dialogTitle:"مشاركة عبر"});}
        else if(navigator.share){await navigator.share({title:"Connectés",text:shareText,...((postUrl||mediaUrl)?{url:postUrl||mediaUrl}:{})});}
        else{location.href="https://wa.me/?text="+encodeURIComponent(shareText);}
      }catch(err){if(err?.name!=="AbortError")toast("تعذرت المشاركة. تحقق من الاتصال وحاول مجدداً.");}
      return;
    }
    const message=e.target.closest("[data-message-author]");if(message){currentConversationId=message.dataset.messageAuthor;$("recipientEmail").value="";switchView("messages");await loadMessages();$("messageBody").focus();return;}
    const seek=e.target.closest("[data-seek]");if(seek){const v=seek.closest(".video-card")?.querySelector("video");if(v)v.currentTime=Math.max(0,Math.min(v.duration||Infinity,v.currentTime+Number(seek.dataset.seek)));return;}
    const full=e.target.closest("[data-fullscreen]");if(full){const v=full.closest(".video-card")?.querySelector("video");if(v?.requestFullscreen)await v.requestFullscreen();return;}
  });
  document.addEventListener("submit",async e=>{const form=e.target.closest(".comment-form");if(!form)return;e.preventDefault();const body=new FormData(form).get("body").toString().trim();if(!body)return;const {error}=await supabase.from("comments").insert({owner_id:user.id,post_id:form.dataset.post,body});if(error)toast(error.message);else{form.reset();loadComments(form.dataset.post);}});
  setAuthMode("signin");init();if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();