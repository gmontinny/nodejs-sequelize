const { Router } = require('express');
const { apiLimiter, authLimiter } = require('../middlewares/rateLimit');
const AuthController = require('../controllers/AuthController');
const UserController = require('../controllers/UserController');
const ProductController = require('../controllers/ProductController');
const CategoryController = require('../controllers/CategoryController');
const TagController = require('../controllers/TagController');
const SalesOrderController = require('../controllers/SalesOrderController');
const RoleController = require('../controllers/RoleController');
const CouponController = require('../controllers/CouponController');
const ProductStatusController = require('../controllers/ProductStatusController');
const SessionController = require('../controllers/SessionController');
const CcTransactionController = require('../controllers/CcTransactionController');
const OrderProductController = require('../controllers/OrderProductController');
const CustomerController = require('../controllers/CustomerController');
const SupplierController = require('../controllers/SupplierController');
const AddressController = require('../controllers/AddressController');
const authMiddleware = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { loginSchema, registerSchema } = require('../validators/authValidator');
const { 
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
} = require('../validators/entityValidator');

const routes = new Router();

// Aplicar rate limit global (API Limiter)
routes.use(apiLimiter);

// Rotas de Autenticação com rate limit mais rigoroso
routes.post('/register', authLimiter, validate(registerSchema), AuthController.register);
routes.post('/login', authLimiter, validate(loginSchema), AuthController.login);
routes.post('/refresh-token', authLimiter, AuthController.refresh);

// Rotas Protegidas
routes.use(authMiddleware);

// Usuários
routes.get('/users', UserController.index);
routes.get('/users/:id', UserController.show);
routes.put('/users/:id', validate(userUpdateSchema), UserController.update);
routes.delete('/users/:id', UserController.delete);

// Produtos
routes.get('/products', ProductController.index);
routes.get('/products/:id', ProductController.show);
routes.post('/products', validate(productSchema), ProductController.store);
routes.put('/products/:id', validate(productSchema), ProductController.update);
routes.delete('/products/:id', ProductController.delete);

// Categorias
routes.get('/categories', CategoryController.index);
routes.get('/categories/:id', CategoryController.show);
routes.post('/categories', validate(categorySchema), CategoryController.store);
routes.put('/categories/:id', validate(categorySchema), CategoryController.update);
routes.delete('/categories/:id', CategoryController.delete);

// Tags
routes.get('/tags', TagController.index);
routes.get('/tags/:id', TagController.show);
routes.post('/tags', validate(tagSchema), TagController.store);
routes.put('/tags/:id', validate(tagSchema), TagController.update);
routes.delete('/tags/:id', TagController.delete);

// Pedidos (Sales Orders)
routes.get('/orders', SalesOrderController.index);
routes.get('/orders/:id', SalesOrderController.show);
routes.post('/orders', validate(salesOrderSchema), SalesOrderController.store);
routes.put('/orders/:id', validate(salesOrderSchema), SalesOrderController.update);
routes.delete('/orders/:id', SalesOrderController.delete);

// Roles
routes.get('/roles', RoleController.index);
routes.get('/roles/:id', RoleController.show);
routes.post('/roles', validate(roleSchema), RoleController.store);
routes.put('/roles/:id', validate(roleSchema), RoleController.update);
routes.delete('/roles/:id', RoleController.delete);

// Coupons
routes.get('/coupons', CouponController.index);
routes.get('/coupons/:id', CouponController.show);
routes.post('/coupons', validate(couponSchema), CouponController.store);
routes.put('/coupons/:id', validate(couponSchema), CouponController.update);
routes.delete('/coupons/:id', CouponController.delete);

// Product Statuses
routes.get('/product-statuses', ProductStatusController.index);
routes.get('/product-statuses/:id', ProductStatusController.show);
routes.post('/product-statuses', validate(productStatusSchema), ProductStatusController.store);
routes.put('/product-statuses/:id', validate(productStatusSchema), ProductStatusController.update);
routes.delete('/product-statuses/:id', ProductStatusController.delete);

// Sessions
routes.get('/sessions', SessionController.index);
routes.get('/sessions/:id', SessionController.show);
routes.post('/sessions', validate(sessionSchema), SessionController.store);
routes.put('/sessions/:id', validate(sessionSchema), SessionController.update);
routes.delete('/sessions/:id', SessionController.delete);

// CC Transactions
routes.get('/transactions', CcTransactionController.index);
routes.get('/transactions/:id', CcTransactionController.show);
routes.post('/transactions', validate(ccTransactionSchema), CcTransactionController.store);
routes.put('/transactions/:id', validate(ccTransactionSchema), CcTransactionController.update);
routes.delete('/transactions/:id', CcTransactionController.delete);

// Order Products
routes.get('/order-products', OrderProductController.index);
routes.get('/order-products/:id', OrderProductController.show);
routes.post('/order-products', validate(orderProductSchema), OrderProductController.store);
routes.put('/order-products/:id', validate(orderProductSchema), OrderProductController.update);
routes.delete('/order-products/:id', OrderProductController.delete);

// Clientes (Customers)
routes.get('/customers', CustomerController.index);
routes.get('/customers/:id', CustomerController.show);
routes.post('/customers', validate(customerSchema), CustomerController.store);
routes.put('/customers/:id', validate(customerSchema), CustomerController.update);
routes.delete('/customers/:id', CustomerController.delete);

// Fornecedores (Suppliers)
routes.get('/suppliers', SupplierController.index);
routes.get('/suppliers/:id', SupplierController.show);
routes.post('/suppliers', validate(supplierSchema), SupplierController.store);
routes.put('/suppliers/:id', validate(supplierSchema), SupplierController.update);
routes.delete('/suppliers/:id', SupplierController.delete);

// Endereços (Addresses)
routes.get('/addresses/cep/:cep', AddressController.fetchByCep);
routes.get('/addresses', AddressController.index);
routes.get('/addresses/:id', AddressController.show);
routes.post('/addresses', validate(addressSchema), AddressController.store);
routes.put('/addresses/:id', validate(addressSchema), AddressController.update);
routes.delete('/addresses/:id', AddressController.delete);

module.exports = routes;