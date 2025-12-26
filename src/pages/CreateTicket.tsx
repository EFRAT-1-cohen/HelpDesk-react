import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Paper } from '@mui/material';
import { AppLayout } from '../components/layout/AppLayout';
import { Loading } from '../components/common/Loading';
import { CreateTicketForm } from '../components/tickets/CreateTicketForm';
import { useTickets } from '../context/useTickets';
import Swal from 'sweetalert2';

export function CreateTicket() {
  const navigate = useNavigate();
  const { priorities, addTicket, fetchTickets, isLoading } = useTickets();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // טעינת עדיפויות אם לא נטענו עדיין
  useEffect(() => {
    if (priorities.length === 0) {
      fetchTickets();
    }
  }, []);

  const handleSubmit = async (data: { subject: string; description: string; priority_id: number }) => {
    try {
      setIsSubmitting(true);
      await addTicket(data);
      
      await Swal.fire({
        icon: 'success',
        title: 'הטיקט נוצר בהצלחה!',
        showConfirmButton: false,
        timer: 1500
      });
      
      navigate('/tickets');
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'שגיאה',
        text: 'לא ניתן ליצור את הטיקט',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <AppLayout>
        <Loading message="טוען..." />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Box sx={{ maxWidth: 600, mx: 'auto' }}>
        <Typography variant="h4" gutterBottom>
          פתיחת טיקט חדש
        </Typography>
        
        <Paper sx={{ p: 3 }}>
          <CreateTicketForm
            onSubmit={handleSubmit}
            priorities={priorities}
            isSubmitting={isSubmitting}
          />
        </Paper>
      </Box>
    </AppLayout>
  );
}
