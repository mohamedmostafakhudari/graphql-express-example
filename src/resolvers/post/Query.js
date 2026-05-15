import { requireAuth } from "../../middleware/requireAuth.js";
import { Posts } from "../../models/Posts.js";

const postQuery = {
	posts: requireAuth(async (parent, args, { user }) => {
		return await Posts.find().exec();
	}),
	post: requireAuth(async (_, { id }, { user }) => {
		console.log(id);
		return await Posts.findOne({ _id: id });
	}),
};

export default postQuery;
