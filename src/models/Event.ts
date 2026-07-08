import mongoose from "mongoose";

export interface IEvent {
     title: string;
     detail: string;
     date: Date;       //  or does it need to be a string? 
     location: string;
     coordinates:[number]; // = coordinates are an array of numbers (latitude, longitude) ? 
}

const EventSchema = new mongoose.Schema<IEvent>({
     title: {
        type: String,
        required: true,
        minLength: [2, "min length is 2 characters"],
        maxLength: [50, "max length is 50 characters"],
    },
     detail: {
        type: String,
        required: true,
        minLength: [2, "min length is 2 characters"],
        maxLength: [250, "max length is 250 characters"],
    },
     date: {
        type: Date,
        required: true,
        min: [new Date("2026-07-03"), 'Event cannot be in the past'],
        max: [new Date('2036-07-03'), 'Event cannot be more than 10 years in the future' ],
    },
     location: {
        type: String,
        required: true,
        minLength: [2, "min length is 2 characters"],
        maxLength: [50, "max length is 50 characters"],
    },
     coordinates: {
        type: [Number],
        required: true,
    },
});

export default mongoose.model("Event", EventSchema);