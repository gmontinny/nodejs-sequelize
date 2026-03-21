const User = require('./User');
const Role = require('./Role');
const Category = require('./Category');
const Product = require('./Product');
const Tag = require('./Tag');
const SalesOrder = require('./SalesOrder');
const Coupon = require('./Coupon');
const ProductStatus = require('./ProductStatus');
const Session = require('./Session');
const RefreshToken = require('./RefreshToken');
const CcTransaction = require('./CcTransaction');
const OrderProduct = require('./OrderProduct');
const Address = require('./Address');
const Customer = require('./Customer');
const Supplier = require('./Supplier');

// User <-> Role (Many-to-Many via UserRole)
User.belongsToMany(Role, { through: 'user_roles', foreignKey: 'user_id', otherKey: 'role_id' });
Role.belongsToMany(User, { through: 'user_roles', foreignKey: 'role_id', otherKey: 'user_id' });

// User <-> RefreshToken (One-to-Many)
User.hasMany(RefreshToken, { foreignKey: 'user_id' });
RefreshToken.belongsTo(User, { foreignKey: 'user_id' });

// Category <-> Category (One-to-Many self reference)
Category.hasMany(Category, { as: 'subcategories', foreignKey: 'parent_id' });
Category.belongsTo(Category, { as: 'parentCategory', foreignKey: 'parent_id' });

// Product <-> Category (Many-to-Many via ProductCategory)
Product.belongsToMany(Category, { through: 'product_categories', foreignKey: 'product_id', otherKey: 'category_id' });
Category.belongsToMany(Product, { through: 'product_categories', foreignKey: 'category_id', otherKey: 'product_id' });

// Product <-> Tag (Many-to-Many via ProductTag)
Product.belongsToMany(Tag, { through: 'product_tags', foreignKey: 'product_id', otherKey: 'tag_id' });
Tag.belongsToMany(Product, { through: 'product_tags', foreignKey: 'tag_id', otherKey: 'product_id' });

// Product <-> ProductStatus (Many-to-One)
Product.belongsTo(ProductStatus, { foreignKey: 'product_status_id' });
ProductStatus.hasMany(Product, { foreignKey: 'product_status_id' });

// SalesOrder <-> User (Many-to-One)
SalesOrder.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(SalesOrder, { foreignKey: 'user_id' });

// SalesOrder <-> Coupon (Many-to-One)
SalesOrder.belongsTo(Coupon, { foreignKey: 'coupon_id' });
Coupon.hasMany(SalesOrder, { foreignKey: 'coupon_id' });

// SalesOrder <-> Session (Many-to-One)
SalesOrder.belongsTo(Session, { foreignKey: 'session_id' });
Session.hasMany(SalesOrder, { foreignKey: 'session_id' });

// SalesOrder <-> CcTransaction (One-to-Many/One)
SalesOrder.hasMany(CcTransaction, { foreignKey: 'order_id' });
CcTransaction.belongsTo(SalesOrder, { foreignKey: 'order_id' });

// SalesOrder <-> OrderProduct (One-to-Many)
SalesOrder.hasMany(OrderProduct, { foreignKey: 'order_id' });
OrderProduct.belongsTo(SalesOrder, { foreignKey: 'order_id' });

// Customer <-> Address (Many-to-One)
Customer.belongsTo(Address, { foreignKey: 'address_id' });
Address.hasMany(Customer, { foreignKey: 'address_id' });

// Supplier <-> Address (Many-to-One)
Supplier.belongsTo(Address, { foreignKey: 'address_id' });
Address.hasMany(Supplier, { foreignKey: 'address_id' });

module.exports = {
  User,
  Role,
  Category,
  Product,
  Tag,
  SalesOrder,
  Coupon,
  ProductStatus,
  Session,
  RefreshToken,
  CcTransaction,
  OrderProduct,
  Address,
  Customer,
  Supplier,
};
