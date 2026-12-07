import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDB from "./config/db.js";
import router from "./user/user.router.js";
import projectRouter from "./projects/project.router.js";
import taskRouter from "./tasks/task.router.js";
dotenv.config();
const PORT=process.env.PORT ||5000;

const app=express();
app.use(express.json());
app.use(cors());
app.use("/users",router);
app.use("/projects",projectRouter);
app.use("/tasks",taskRouter);

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();