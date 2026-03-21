const { z } = require('zod');

const loginSchema = z.object({
  body: z.object({
    email: z.string({ required_error: "Email é obrigatório" }).email("Email inválido"),
    password: z.string({ required_error: "Senha é obrigatória" }).min(6, "A senha deve ter no mínimo 6 caracteres")
  })
});

const registerSchema = z.object({
  body: z.object({
    first_name: z.string({ required_error: "Nome é obrigatório" }).min(2, "Nome deve ter no mínimo 2 caracteres"),
    last_name: z.string({ required_error: "Sobrenome é obrigatório" }).min(2, "Sobrenome deve ter no mínimo 2 caracteres"),
    email: z.string({ required_error: "Email é obrigatório" }).email("Email inválido"),
    password: z.string({ required_error: "Senha é obrigatória" }).min(6, "A senha deve ter no mínimo 6 caracteres")
  })
});

module.exports = {
  loginSchema,
  registerSchema
};
