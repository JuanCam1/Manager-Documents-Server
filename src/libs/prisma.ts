

import {PrismaMariaDb} from '@prisma/adapter-mariadb'
import {PrismaClient} from '../../prisma/generated/prisma/client'
import { EnvConfig } from '../utils/env-config'


const envConfig = EnvConfig.getInstance();

const adapter = new PrismaMariaDb({
  host: envConfig.DB_HOST,
  port: envConfig.DB_PORT,
  user: envConfig.DB_USERNAME,
  password: envConfig.DB_PASSWORD,
  database: envConfig.DB_NAME,
});

export const prisma = new PrismaClient({ adapter})