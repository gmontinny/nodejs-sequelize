const { z } = require('zod');

const customerSchema = z.object({
  body: z.object({
    full_name: z.string({ required_error: "Nome completo é obrigatório" }).min(3),
    email: z.string({ required_error: "Email é obrigatório" }).email(),
    phone: z.string().optional(),
    tax_id: z.string({ required_error: "CPF/CNPJ é obrigatório" }),
    birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data deve estar no formato YYYY-MM-DD").optional()
  })
});

const supplierSchema = z.object({
  body: z.object({
    company_name: z.string({ required_error: "Nome da empresa é obrigatório" }).min(2),
    trade_name: z.string().optional(),
    tax_id: z.string({ required_error: "CNPJ é obrigatório" }),
    email: z.string().email().optional(),
    phone: z.string().optional()
  })
});

const addressSchema = z.object({
  body: z.object({
    cep: z.string({ required_error: "CEP é obrigatório" }).regex(/^\d{5}-?\d{3}$/, "CEP inválido"),
    logradouro: z.string({ required_error: "Logradouro é obrigatório" }),
    numero: z.string({ required_error: "Número é obrigatório" }),
    complemento: z.string().optional(),
    bairro: z.string({ required_error: "Bairro é obrigatório" }),
    localidade: z.string({ required_error: "Cidade é obrigatória" }),
    uf: z.string({ required_error: "UF é obrigatória" }).length(2, "UF deve ter 2 caracteres"),
    customer_id: z.number().optional(),
    supplier_id: z.number().optional()
  })
});

const productSchema = z.object({
  body: z.object({
    sku: z.string({ required_error: "SKU é obrigatório" }),
    name: z.string({ required_error: "Nome é obrigatório" }),
    description: z.string().optional(),
    product_status_id: z.number({ required_error: "ID do status do produto é obrigatório" }),
    regular_price: z.number().optional(),
    discount_price: z.number().optional(),
    quantity: z.number().int().optional(),
    taxable: z.boolean().optional()
  })
});

const categorySchema = z.object({
  body: z.object({
    name: z.string({ required_error: "Nome é obrigatório" }),
    parent_id: z.number().optional()
  })
});

const tagSchema = z.object({
  body: z.object({
    name: z.string({ required_error: "Nome é obrigatório" })
  })
});

const roleSchema = z.object({
  body: z.object({
    name: z.string({ required_error: "Nome é obrigatório" })
  })
});

const couponSchema = z.object({
  body: z.object({
    code: z.string({ required_error: "Código do cupom é obrigatório" }),
    description: z.string().optional(),
    discount_value: z.number().optional(),
    discount_type: z.string().optional(),
    times_used: z.number().int().optional(),
    max_usage: z.number().int().optional(),
    coupon_status: z.string().optional()
  })
});

const productStatusSchema = z.object({
  body: z.object({
    name: z.string({ required_error: "Nome é obrigatório" })
  })
});

const userUpdateSchema = z.object({
  body: z.object({
    first_name: z.string().optional(),
    last_name: z.string().optional(),
    email: z.string().email().optional(),
    password: z.string().min(6).optional()
  })
});

const salesOrderSchema = z.object({
  body: z.object({
    user_id: z.number({ required_error: "ID do usuário é obrigatório" }),
    coupon_id: z.number().optional(),
    session_id: z.number().optional(),
    order_status: z.string().optional(),
    order_date: z.string().optional(),
    total_amount: z.number().optional()
  })
});

const sessionSchema = z.object({
  body: z.object({
    user_id: z.number({ required_error: "ID do usuário é obrigatório" })
  })
});

const ccTransactionSchema = z.object({
  body: z.object({
    order_id: z.number({ required_error: "ID do pedido é obrigatório" }),
    trans_date: z.string().optional(),
    trans_status: z.string().optional(),
    amount: z.number().optional()
  })
});

const orderProductSchema = z.object({
  body: z.object({
    order_id: z.number({ required_error: "ID do pedido é obrigatório" }),
    product_id: z.number({ required_error: "ID do produto é obrigatório" }),
    quantity: z.number().int({ required_error: "Quantidade é obrigatória" }),
    price: z.number().optional()
  })
});

module.exports = {
  customerSchema,
  supplierSchema,
  addressSchema,
  productSchema,
  categorySchema,
  tagSchema,
  roleSchema,
  couponSchema,
  productStatusSchema,
  userUpdateSchema,
  salesOrderSchema,
  sessionSchema,
  ccTransactionSchema,
  orderProductSchema
};
