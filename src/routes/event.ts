import { getAllEvents, getOneEvent, createEvent, updateEvent, deleteEvent } from "#controllers/event";

import express from "express";

const api = express.Router()

api.route("/").get(getAllEvents).post(createEvent);
api.route("/:id").put(updateEvent).get(getOneEvent).delete(deleteEvent);

export default api;