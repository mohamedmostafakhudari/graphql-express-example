import mongoose, { Schema } from "mongoose";

const CommentSchema = new Schema(
	{
		content: {
			type: String,
			required: true,
		},
		user: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
		post: {
			type: Schema.Types.ObjectId,
			ref: "Post",
			required: true,
			index: true,
		},
	},
	{ timestamps: true },
);

export const Comments = mongoose.model("Comments", CommentSchema);
