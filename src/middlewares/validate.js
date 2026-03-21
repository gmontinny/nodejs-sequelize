const { ZodError } = require('zod');

const validate = (schema) => (req, res, next) => {
  try {
    const validated = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    
    // Opcional: substituir req por dados validados/transformados
    // req.body = validated.body;
    // req.query = validated.query;
    // req.params = validated.params;
    
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        error: "Erro de validação",
        details: err.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message
        }))
      });
    }
    return res.status(500).json({ error: "Erro interno no validador" });
  }
};

module.exports = validate;
