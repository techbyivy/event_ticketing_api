import { Router } from 'express';
import { getTickets, getTicket, addTicket, updateTicket, deleteTicket } from '../controllers/ticketController.js';

const router = Router();

router.get('/', getTickets);
router.get('/:id', getTicket);
router.post('/', addTicket);
router.put('/:id', updateTicket);
router.delete('/:id', deleteTicket);

export default router;