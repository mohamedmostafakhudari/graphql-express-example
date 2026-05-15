import { requireAuth } from "../../middleware/requireAuth.js";
import { Posts } from "../../models/Posts.js";

const postMutation = {
	addPost: requireAuth(async (_, { post }, context) => {
		post.user = context.user.id;
		return await Posts.create(post);
	}),
	deletePost: requireAuth(async (_, { id }, context) => {
		return await Posts.findByIdAndDelete(id);
	}),
	updatePost: requireAuth(async (_, { id, post }, context) => {
		return await Posts.findOneAndUpdate({ _id: id }, post, { new: true });
	}),
};

export default postMutation;
