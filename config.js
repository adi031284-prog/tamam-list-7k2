// הגדרות החיבור לרשימה המשותפת. ללא firebase האפליקציה עובדת במכשיר יחיד בלבד.
window.APP_CONFIG = {
  famId: "",
  firebase: {
    apiKey: "AIzaSyBMwYjRk1jaAHw_Vd9YaSDaAVLYhsjgnqA",
    authDomain: "tamam-supermarket.firebaseapp.com",
    projectId: "tamam-supermarket",
    storageBucket: "tamam-supermarket.firebasestorage.app",
    messagingSenderId: "707977299784",
    appId: "1:707977299784:web:5ae2a8d9f45f431b5ed57d"
  },
  // כתובות חיפוש באתרי הקנייה. {q} מוחלף בשם הפריט. טרם אומתו: ראו הוראות בדיקה.
  storeLinks: [
    { name: "שופרסל", url: "https://www.shufersal.co.il/online/he/search?text={q}" },
    { name: "רמי לוי", url: "https://www.rami-levy.co.il/he/online/search?q={q}" },
    { name: "ויקטורי", url: "https://www.victoryonline.co.il/search?q={q}" }
  ]
};
