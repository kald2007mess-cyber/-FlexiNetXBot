const tabContent = {
  profile:{title:"الحساب",heading:"الملف الشخصي",detail:"ستظهر هنا معلومات الحساب وإعداداته عند ربط خدمات البوت."},
  add:{title:"إضافة مستخدم",heading:"إضافة مستخدم",detail:"يمكن تخصيص هذا القسم لإضافة المستخدمين وإدارة صلاحياتهم."},
  home:{title:"الرئيسية",heading:"أهلاً بك في FlexiNetXBot",detail:"اختر أحد الأقسام من شريط التنقل بالأسفل للمتابعة."},
  notes:{title:"الملاحظات",heading:"الملاحظات",detail:"يمكن تخصيص هذا القسم لحفظ الملاحظات والتنبيهات."},
  mobile:{title:"الهاتف",heading:"قسم الهاتف",detail:"يمكن إضافة أدوات الهاتف هنا عند توصيل وظائف البوت."}
};
const title=document.querySelector("#page-title");
const panel=document.querySelector("#page-panel");
const buttons=document.querySelectorAll(".nav-item");
buttons.forEach(button=>button.addEventListener("click",()=>{
  const content=tabContent[button.dataset.tab];
  if(!content)return;
  buttons.forEach(item=>{
    const active=item===button;
    item.classList.toggle("active",active);
    item.setAttribute("aria-pressed",String(active));
  });
  title.textContent=content.title;
  panel.querySelector("h2").textContent=content.heading;
  panel.querySelector("p").textContent=content.detail;
}));