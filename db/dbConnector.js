import mongoose from "mongoose";

const connectToDatabase = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("connected to DB");
	} catch (error) {
		throw error;
	}
};

export { connectToDatabase };
