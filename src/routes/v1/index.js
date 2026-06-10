import {Router} from 'express';
import {userRoutes} from './user.routes.js';

const V1Router = Router();

V1Router.use('/users', userRoutes);

export {V1Router};