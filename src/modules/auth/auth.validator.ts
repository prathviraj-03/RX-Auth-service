import Joi from 'joi';

export const registerSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string()
		.min(8)
		.pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])'))
		.required(),
}).required();

export const loginSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string().required(),
}).required();

export const refreshTokenSchema = Joi.object({
	refreshToken: Joi.string().required(),
}).required();

export const forgotPasswordSchema = Joi.object({
	email: Joi.string().email().required(),
}).required();

export const resetPasswordSchema = Joi.object({
	token: Joi.string().required(),
	password: Joi.string()
		.min(8)
		.pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])'))
		.required(),
}).required();
