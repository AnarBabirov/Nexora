import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
    try {
        const uri = process.env.MONGO_URI;

        if (!uri) {
            throw new Error("MONGO_URI is not defined!");
        }

        await mongoose.connect(uri);

        console.log("Successfully connected to DB!");
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }

        throw error;
    }
};

export default connectDB;