const { z } = require('zod');

const translateType = (type) => {
  const types = {
    string: 'texto',
    number: 'número',
    boolean: 'booleano',
    integer: 'inteiro',
    float: 'decimal',
    date: 'data',
    array: 'lista',
    object: 'objeto',
    undefined: 'indefinido',
    null: 'nulo',
  };
  return types[type] || type;
};

const customErrorMap = (issue, ctx) => {
  switch (issue.code) {
    case z.ZodIssueCode.invalid_type:
      if (issue.received === 'undefined') {
        return { message: 'Este campo é obrigatório' };
      }
      return { message: `Esperado ${translateType(issue.expected)}, mas recebeu ${translateType(issue.received)}` };
    case z.ZodIssueCode.invalid_string:
      if (issue.validation === 'email') {
        return { message: 'Email inválido' };
      }
      if (issue.validation === 'url') {
        return { message: 'URL inválida' };
      }
      if (issue.validation === 'uuid') {
        return { message: 'UUID inválido' };
      }
      return { message: `String inválida: ${issue.validation}` };
    case 'invalid_format': // Para versões que usam esse código para email/url falhando
      if (issue.format === 'email') {
        return { message: 'Email inválido' };
      }
      if (issue.format === 'url') {
        return { message: 'URL inválida' };
      }
      return { message: 'Formato inválido' };
    case 'too_small': // Para versões que usam string como código
    case z.ZodIssueCode.too_small:
      if (issue.type === 'string') {
        return { message: `Deve ter no mínimo ${issue.minimum} caracteres` };
      }
      if (issue.type === 'number') {
        return { message: `Deve ser no mínimo ${issue.minimum}` };
      }
      if (issue.type === 'array') {
        return { message: `Deve ter no mínimo ${issue.minimum} itens` };
      }
      break;
    case z.ZodIssueCode.too_big:
      if (issue.type === 'string') {
        return { message: `Deve ter no máximo ${issue.maximum} caracteres` };
      }
      if (issue.type === 'number') {
        return { message: `Deve ser no máximo ${issue.maximum}` };
      }
      if (issue.type === 'array') {
        return { message: `Deve ter no máximo ${issue.maximum} itens` };
      }
      break;
    case z.ZodIssueCode.invalid_enum_value:
      return { message: `Valor inválido. Esperado: ${issue.options.join(', ')}` };
    case z.ZodIssueCode.invalid_date:
      return { message: 'Data inválida' };
  }

  return { message: (ctx && ctx.defaultError) ? ctx.defaultError : 'Entrada inválida' };
};

z.setErrorMap(customErrorMap);

module.exports = customErrorMap;
