import Event from "#models/Event";

import { type Request, type Response } from "express";

// get ALL Events
export const getAllEvents = async (req: Request, res: Response) => {
    try {
        const events = await Event.find()
        if(!events.length) {
            res.status(200).json({ msg: "No events in the database", results: events}) // `results` must always be present — the frontend reads data.results
        // unconditionally. `msg` is just additive, for readability, and the frontend ignores it.
        } else {
            res.status(200).json({ results: events });
        }
    } catch(error) {
        res.status(500).json(error)
    }
};

// get ONE Event
export const getOneEvent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const event = await Event.findById(id)

        if(event) {
            return res.status(200).json(event)
        }
            res.status(404).json({ msg: "I could not find that Event :( "})
    } catch(error) {
        res.status(500).json(error)
    }
};

// Create an Event
export const createEvent = async (req: Request, res: Response) => {
    try {
        const {  title,  detail,  date,  location,  coordinates } = req.body;
        const event = await Event.create({  title,  detail,  date,  location,  coordinates })
        res.status(201).json({ msg: "Event created successfully!", event})
    } catch(error) {
        res.status(500).json(error)
    }
};

// Edit an Event
export const updateEvent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const {  title,  detail,  date,  location,  coordinates } = req.body;

        const event = await Event.findByIdAndUpdate(id, {
             title,
             date,
             detail,
             location,
             coordinates
        }, {
            returnDocument: "after",
        });
        if(!event) {
            res.status(404).json({ msg: "I could not find that Event :("})
        } else {
            res.status(200).json({ msg: "Event updated", event})
        }
    } catch(error) {
        res.status(500).json(error);
    }
};

// Delete an Event
export const deleteEvent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const event = await Event.findByIdAndDelete(id)

        if(!event) {
           res.status(404).json({ msg: "I could not find that Event :( "})
        } else {
            res.status(200).json({ msg: "Event deleted successfully!", event})
        }
    } catch(error) {
        res.status(500).json(error);
    }
};