import mongoose, { Schema } from "mongoose";

const PostSchema = new Schema(
	{
		title: {
			type: String,
			trim: true,
		},
		content: {
			type: String,
		},
		user: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
		// comments are resolved via a virtual
	},
	{ timestamps: true },
);

// Virtual: find all Comments whose `post` field points to this Post
PostSchema.virtual("comments", {
	ref: "Comment",
	localField: "_id",
	foreignField: "post",
});

PostSchema.set("toObject", { virtuals: true });
PostSchema.set("toJSON", { virtuals: true });

export const Posts = mongoose.model("Posts", PostSchema);
