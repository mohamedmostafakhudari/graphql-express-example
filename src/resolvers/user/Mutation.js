import authController from "../../controllers/auth.controller.js";

const userMutation = {
	register: authController.signup,
	login: authController.login,
};
export default userMutation;
