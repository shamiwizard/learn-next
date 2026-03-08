import * as pg from 'pg';
import { Sequelize }  from 'sequelize';
const sequelize = new Sequelize({
  dialectModule: pg,
  dialect: 'postgres',
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: 'nextjs-blog',
  port: process.env.DATABASE_PORT
});

export default sequelize;
