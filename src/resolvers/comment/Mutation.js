import { requireAuth } from "../../middleware/requireAuth.js";
import { Comments } from "../../models/Comments.js";

const commentMutation = {
	addComment: requireAuth(async (parent, { comment }, context) => {
		comment.user = context.user.id;
		comment.post = parent._id;
		console.log(comment);
		return await Comments.create(comment);
	}),
	deleteComment: requireAuth(async (parent, { id }, context) => {
		return await Comments.findByIdAndDelete(id);
	}),
	updateComment: requireAuth(async (parent, { id, comment }, context) => {
		return await Comments.findOneAndUpdate({ _id: id }, comment, {
			new: true,
		});
	}),
};

export default commentMutation;
