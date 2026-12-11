import db from '../database/db.js';

const validateEvent = ({ title, venue, date, price, capacity }) => {
  if (!title || !venue || !date || price === undefined || capacity === undefined) {
    return 'title, venue, date, price and capacity are required';
  }
  if (typeof price !== 'number' || price < 0) {
    return 'price must be a number, 0 or more';
  }
  if (!Number.isInteger(capacity) || capacity < 1) {
    return 'capacity must be a whole number above 0';
  }
  return null;
};

export const getEvents = (req, res) => {
  res.status(200).json(db.events);
};

export const getEvent = (req, res) => {
  const event = db.events.find((e) => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.status(200).json(event);
};

export const addEvent = (req, res) => {
  const body = req.body ?? {};
  const error = validateEvent(body);
  if (error) return res.status(400).json({ message: error });

  const { title, venue, date, price, capacity } = body;
  const id = Math.max(0, ...db.events.map((e) => e.id)) + 1;
  const event = { id, title, venue, date, price, capacity };

  db.events.push(event);
  res.status(201).json(event);
};

export const updateEvent = (req, res) => {
  const event = db.events.find((e) => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ message: 'Event not found' });

  const body = req.body ?? {};
  const error = validateEvent(body);
  if (error) return res.status(400).json({ message: error });

  const { title, venue, date, price, capacity } = body;
  Object.assign(event, { title, venue, date, price, capacity });
  res.status(200).json(event);
};

export const deleteEvent = (req, res) => {
  const index = db.events.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Event not found' });

  db.events.splice(index, 1);
  res.status(200).json({ message: 'Event deleted' });
};