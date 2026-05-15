import { requireAuth } from "../../middleware/requireAuth.js";
import { Comments } from "../../models/Comments.js";

const commentQuery = {
	comments: requireAuth(async (_, args, contextValue) => {
		return await Comments.find().exec();
	}),
	comment: requireAuth(async (_, { id }, contextValue) => {
		return await Comments.findOne({ _id: id });
	}),
};

export default commentQuery;
