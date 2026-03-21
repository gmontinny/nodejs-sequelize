const { z } = require('zod');

const customerSchema = z.object({
  body: z.object({
    full_name: z.string().min(3),
    email: z.string().email(),
    phone: z.string().optional(),
    tax_id: z.string(),
    birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data deve estar no formato YYYY-MM-DD").optional()
  })
});

const supplierSchema = z.object({
  body: z.object({
    company_name: z.string().min(2),
    trade_name: z.string().optional(),
    tax_id: z.string(),
    email: z.string().email().optional(),
    phone: z.string().optional()
  })
});

const addressSchema = z.object({
  body: z.object({
    cep: z.string().regex(/^\d{5}-?\d{3}$/, "CEP inválido"),
    logradouro: z.string(),
    numero: z.string(),
    complemento: z.string().optional(),
    bairro: z.string(),
    localidade: z.string(),
    uf: z.string().length(2, "UF deve ter 2 caracteres"),
    customer_id: z.number().optional(),
    supplier_id: z.number().optional()
  })
});

const productSchema = z.object({
  body: z.object({
    sku: z.string(),
    name: z.string(),
    description: z.string().optional(),
    product_status_id: z.number(),
    regular_price: z.number().optional(),
    discount_price: z.number().optional(),
    quantity: z.number().int().optional(),
    taxable: z.boolean().optional()
  })
});

const categorySchema = z.object({
  body: z.object({
    name: z.string(),
    parent_id: z.number().optional()
  })
});

const tagSchema = z.object({
  body: z.object({
    name: z.string()
  })
});

const roleSchema = z.object({
  body: z.object({
    name: z.string()
  })
});

const couponSchema = z.object({
  body: z.object({
    code: z.string(),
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
    name: z.string()
  })
});

const userUpdateSchema = z.object({
  body: z.object({
    first_name: z.string().min(2).optional(),
    last_name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    password: z.string().min(6).optional()
  })
}).passthrough();

const salesOrderSchema = z.object({
  body: z.object({
    user_id: z.number(),
    coupon_id: z.number().optional(),
    session_id: z.number().optional(),
    order_status: z.string().optional(),
    order_date: z.string().optional(),
    total_amount: z.number().optional()
  })
});

const sessionSchema = z.object({
  body: z.object({
    user_id: z.number()
  })
});

const ccTransactionSchema = z.object({
  body: z.object({
    order_id: z.number(),
    trans_date: z.string().optional(),
    trans_status: z.string().optional(),
    amount: z.number().optional()
  })
});

const orderProductSchema = z.object({
  body: z.object({
    order_id: z.number(),
    product_id: z.number(),
    quantity: z.number().int(),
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
