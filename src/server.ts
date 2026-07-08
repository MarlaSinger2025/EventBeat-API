import express from "express";
import event from "#routes/event";
import cors from "cors";
import connectDB from "./dbinit.ts";

const app = express ();

await connectDB();

const port = process.env.PORT || 8080;

//middleware
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Hello world!");
});

app.use("/api/v2/events", event);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});