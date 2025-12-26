import { ticketsService } from '../services/ticketsService';
//אתחול זה בשביל שיהיו סטטוסים בסיסיים במערכת בעיקר לצורך הגפים

export async function initializeDatabase() {
  try {
    
    // בדיקה - מה יש
    const existingStatuses = await ticketsService.getStatuses();
    
    // אם יש פחות מ-3, נוסיף את החסרים
    const requiredStatuses = ['open', 'in_progress', 'closed'];
    
    for (const statusName of requiredStatuses) {
      const exists = existingStatuses.some(s => s.name === statusName);
      if (!exists) {
        await ticketsService.createStatus(statusName);
      }
    }
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
  }
}