import { DataTypes, Model, ForeignKey } from 'sequelize';
import sequelize from '@config/database';
import Store from './Store';

class Order extends Model {
  public id!: number;
  public storeId!: ForeignKey<Store['id']>;
  public customerName!: string;
  public customerEmail!: string;
  public customerPhone!: string;
  public totalPrice!: number;
  public status!: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  public items!: any[];
  public notes!: string;
  public paymentMethod!: 'cash' | 'card' | 'pix';
  public paymentStatus!: 'pending' | 'paid' | 'failed';
  public stripePaymentId!: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    storeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Store,
        key: 'id',
      },
    },
    customerName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    customerEmail: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    customerPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    totalPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'preparing', 'ready', 'delivered', 'cancelled'),
      defaultValue: 'pending',
    },
    items: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    paymentMethod: {
      type: DataTypes.ENUM('cash', 'card', 'pix'),
      defaultValue: 'cash',
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'paid', 'failed'),
      defaultValue: 'pending',
    },
    stripePaymentId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'orders',
    timestamps: true,
  }
);

Order.belongsTo(Store, { foreignKey: 'storeId' });

export default Order;
