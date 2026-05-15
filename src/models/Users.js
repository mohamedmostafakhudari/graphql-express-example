import bcrypt from "bcrypt";
import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
	{
		name: {
			type: String,
			trim: true,
		},
		email: {
			type: String,
			trim: true,
			lowercase: true,
			unique: true,
		},
		password: {
			type: String,
			required: [true, "Password is required"],
		},
		// posts are resolved via a virtual (see bottom of file) —
	},
	{ timestamps: true },
);

// Virtual: find all Posts whose `user` field points to this User
UserSchema.virtual("posts", {
	ref: "Post",
	localField: "_id",
	foreignField: "user",
});

UserSchema.pre("save", async function () {
	if (this.isModified("password")) {
		this.password = await bcrypt.hash(this.password, 10);
	}
});
UserSchema.set("toObject", { virtuals: true });
UserSchema.set("toJSON", { virtuals: true });

export const Users = mongoose.model("Users", UserSchema);
