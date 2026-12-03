import { config } from '../config/configLoader';
import { Sequelize, DataTypes } from 'sequelize';

const connection = new Sequelize(
    config.MYSQL_DATABASE,
    config.MYSQL_USER,
    config.MYSQL_PASSWORD,
    {
        dialect: 'mysql',
        host: 'mysql',
        port: 3306,
        logging: false,
        define: {
            charset: 'utf8mb4',
            collate: 'utf8mb4_unicode_ci',
        },
        dialectOptions: {
            charset: 'utf8mb4',
            // caching_sha2_password fetches the RSA key over plaintext on a cold auth cache; accepted on the internal compose network.
            allowPublicKeyRetrieval: true,
        }
    }
);

connection
    .authenticate()
    .then(() => {
        console.info('INFO - Database connected.')
    })
    .catch((err) => {
        console.error('ERROR - Unable to connect to the database:', err)
    });

export { connection, DataTypes };