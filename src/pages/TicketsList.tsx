import { useState, useEffect, useCallback } from 'react';
import { Box, Typography, Button, Alert } from '@mui/material';
import { Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { Loading } from '../components/common/Loading';
import { TicketCard } from '../components/tickets/TicketCard';
import { TicketFilters } from '../components/tickets/TicketFilters';
import { useTickets } from '../context/useTickets';
import { useAuth } from '../context/useAuth';
import type { Ticket } from '../types';

export function TicketsList() {
  const { tickets, statuses, priorities, isLoading, error, fetchTickets } = useTickets();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [filteredTickets, setFilteredTickets] = useState<Ticket[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');

  // טעינת נתונים בפעם הראשונה
  useEffect(() => {
    if (tickets.length === 0) {
      fetchTickets();
    }
  }, []);

  // סינון הטיקטים
  const filterTickets = useCallback(() => {
    let filtered = [...tickets];

    if (searchTerm) {
      filtered = filtered.filter(
        (ticket) =>
          ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ticket.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedStatus) {
      filtered = filtered.filter(
        (ticket) => ticket.status_id?.toString() === selectedStatus
      );
    }

    if (selectedPriority) {
      filtered = filtered.filter(
        (ticket) => ticket.priority_id?.toString() === selectedPriority
      );
    }

    setFilteredTickets(filtered);
  }, [tickets, searchTerm, selectedStatus, selectedPriority]);

  useEffect(() => {
    filterTickets();
  }, [filterTickets]);

  if (isLoading) {
    return (
      <AppLayout>
        <Loading message="טוען טיקטים..." />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          טיקטים
        </Typography>
        {user?.role === 'customer' && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/tickets/new')}
          >
            טיקט חדש
          </Button>
        )}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <TicketFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedPriority={selectedPriority}
        onPriorityChange={setSelectedPriority}
        statuses={statuses}
        priorities={priorities}
      />

      {filteredTickets.length === 0 ? (
        <Alert severity="info">
          {tickets.length === 0 ? 'אין טיקטים להצגה' : 'לא נמצאו טיקטים מתאימים לחיפוש'}
        </Alert>
      ) : (
        <Box>
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </Box>
      )}
    </AppLayout>
  );
}
