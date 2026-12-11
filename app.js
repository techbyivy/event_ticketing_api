import eventRoutes from './routes/event.routes.js';
import userRoutes from './routes/user.routes.js';
import ticketRoutes from './routes/ticket.routes.js';

import express from 'express'

const app= express();
const PORT= 3000;

app.use(express.json());

app.use('/api/events', eventRoutes)
app.use('/api/users', userRoutes)
app.use('/api/tickets', ticketRoutes)

app.get('/', (req,res)=> {
    res.status(200).json({message:'Event Ticketing API is running'});
});

app.listen(PORT, ()=> {
    console.log(`Server running on http://localhost:${PORT}`);
});
