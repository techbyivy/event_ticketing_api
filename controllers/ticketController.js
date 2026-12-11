import db from '../database/db.js';

const validateTicket = ({ userId, eventId, quantity, status }, currentId) => {
  if (userId === undefined || eventId === undefined || quantity === undefined || !status) {
    return 'userId, eventId, quantity and status are required';
  }
  if (!db.users.some((u) => u.id === userId)) return 'userId does not exist';

  const event = db.events.find((e) => e.id === eventId);
  if (!event) return 'eventId does not exist';

  if (!Number.isInteger(quantity) || quantity < 1) {
    return 'quantity must be a whole number above 0';
  }
  if (status !== 'booked' && status !== 'cancelled') {
    return 'status must be booked or cancelled';
  }

  if (status === 'booked') {
    const taken = db.tickets
      .filter((t) => t.eventId === eventId && t.status === 'booked' && t.id !== currentId)
      .reduce((total, t) => total + t.quantity, 0);

    if (taken + quantity > event.capacity) {
      return `Only ${Math.max(0, event.capacity - taken)} seats left for this event`;
    }
  }
  return null;
};

export const getTickets = (req, res) => {
  res.status(200).json(db.tickets);
};

export const getTicket = (req, res) => {
  const ticket = db.tickets.find((t) => t.id === Number(req.params.id));
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  res.status(200).json(ticket);
};

export const addTicket = (req, res) => {
  // A new ticket is "booked" unless you say otherwise
  const { userId, eventId, quantity, status = 'booked' } = req.body ?? {};
  const data = { userId, eventId, quantity, status };

  const error = validateTicket(data);
  if (error) return res.status(400).json({ message: error });

  const id = Math.max(0, ...db.tickets.map((t) => t.id)) + 1;
  const ticket = { id, ...data };

  db.tickets.push(ticket);
  res.status(201).json(ticket);
};

export const updateTicket = (req, res) => {
  const ticket = db.tickets.find((t) => t.id === Number(req.params.id));
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

  const { userId, eventId, quantity, status } = req.body ?? {};
  const data = { userId, eventId, quantity, status };

  const error = validateTicket(data, ticket.id);
  if (error) return res.status(400).json({ message: error });

  Object.assign(ticket, data);
  res.status(200).json(ticket);
};

export const deleteTicket = (req, res) => {
  const index = db.tickets.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Ticket not found' });

  db.tickets.splice(index, 1);
  res.status(200).json({ message: 'Ticket deleted' });
};