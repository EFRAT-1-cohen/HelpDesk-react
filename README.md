# 🎫 Helpdesk - מערכת ניהול טיקטים

מערכת Helpdesk לניהול פניות ותמיכה טכנית, בנויה ב-React + TypeScript.

## 📋 תיאור המערכת

אפליקציה לניהול פניות במערכת. משתמש מכניס פנייה, ראש צוות (מנהל) מנתב את הפנייה למזכיר המתאים, והמזכיר יכול לטפל בסטטוסים של הפנייה.

## 🛠️ טכנולוגיות

- **React 18** - ספריית UI
- **TypeScript** - טיפוסים סטטיים
- **Vite** - כלי בנייה מהיר
- **Material-UI (MUI)** - ספריית עיצוב
- **React Router** - ניווט
- **Axios** - קריאות HTTP
- **Recharts** - גרפים וויזואליזציה
- **SweetAlert2** - התראות יפות

## 👥 תפקידי משתמשים

### Customer (לקוח)
- רואה רק טיקטים שהוא יצר
- יכול לפתוח טיקט חדש
- יכול להוסיף תגובות בטיקט שלו

### Agent (נציג)
- רואה רק טיקטים שהוקצו אליו
- יכול לעדכן סטטוס טיקט
- יכול להוסיף תגובות

### Admin (מנהל)
- רואה את כל הטיקטים
- יכול לשנות סטטוסים
- יכול להקצות טיקטים ל-Agent
- יכול להוסיף סטטוסים ועדיפויות חדשים

## 🗺️ ניתובים

| נתיב | תיאור | הרשאה |
|------|-------|-------|
| `/login` | טופס התחברות | ציבורי |
| `/register` | טופס הרשמה | ציבורי |
| `/dashboard` | מסך פתיחה מותאם לפי role | מחובר |
| `/tickets` | רשימת טיקטים | מחובר |
| `/tickets/:id` | פרטי טיקט + תגובות | מחובר |
| `/tickets/new` | פתיחת טיקט חדש | customer בלבד |
| `/users` | ניהול משתמשים | admin בלבד |
| `/reports` | דוחות וסטטיסטיקות | admin, agent |
| `/manage-system` | ניהול סטטוסים ועדיפויות | admin בלבד |
| `*` | דף 404 | כולם |

## 🔒 אבטחה

- **Route Guard** - משתמש לא מחובר מופנה ל-login
- **גישה לפי role** - חסימה בצד לקוח למסכים לפי תפקיד
- **JWT Token** - אימות מול השרת

## 🗃️ מצב גלובלי (Context + useReducer)

המערכת משתמשת ב-Context API עם useReducer לניהול מצב גלובלי:

### AuthContext
- `user` - פרטי המשתמש המחובר
- `token` - JWT token
- `login()` - פונקציית התחברות
- `logout()` - פונקציית התנתקות
- `isLoading` - מצב טעינה

### TicketsContext
- `tickets` - רשימת הטיקטים
- `statuses` - רשימת הסטטוסים
- `priorities` - רשימת העדיפויות
- `fetchTickets()` - טעינת טיקטים
- `addTicket()` - הוספת טיקט
- `updateTicket()` - עדכון טיקט
- `deleteTicket()` - מחיקת טיקט
- `addStatus()` - הוספת סטטוס
- `addPriority()` - הוספת עדיפות

## 📁 מבנה הפרויקט

```
src/
├── components/          # קומפוננטות UI
│   ├── auth/           # טפסי התחברות והרשמה
│   ├── common/         # קומפוננטות משותפות (Loading)
│   ├── dashboard/      # דשבורדים לפי תפקיד
│   ├── layout/         # Header, AppLayout
│   ├── tickets/        # קומפוננטות טיקטים
│   └── users/          # קומפוננטות משתמשים
├── context/            # Context API
│   ├── AuthContext.tsx
│   ├── TicketsContext.tsx
│   ├── useAuth.ts
│   └── useTickets.ts
├── guards/             # Route Guards
│   └── ProtectedRoute.tsx
├── pages/              # דפים ראשיים
├── routes/             # הגדרות ניתוב
├── services/           # קריאות API
├── types/              # טיפוסי TypeScript
└── utils/              # פונקציות עזר
```

## 🚀 הרצה

### התקנה
```bash
npm install
```

### הרצת השרת (חובה קודם!)
יש להוריד ולהריץ את השרת מ:
https://github.com/sarataber/helpdesk-api

### הרצת הפרויקט
```bash
npm run dev
```

האפליקציה תרוץ בכתובת: http://localhost:5173

## 🔌 חיבור לשרת

השרת רץ בכתובת: http://localhost:4000

ניתן לבדוק את ה-API דרך Swagger או Postman.

## ✨ תכונות נוספות

- עיצוב RTL (ימין לשמאל) לעברית
- עיצוב נקי ומקצועי עם Material-UI
- התראות יפות עם SweetAlert2
- גרפים ודוחות עם Recharts
- טעינה (Loading) בזמן המתנה
- הודעות שגיאה ו"אין נתונים"
"# HelpDesk-react" 
