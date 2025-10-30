import { Router } from 'express';
import AuthHeader from './app/middlewares/auth.js';
import UserController from './app/controllers/UserController.js';
import SessionController from './app/controllers/SessionController.js';
import TaskController from './app/controllers/TaskController.js';

const routes = new Router();

routes.post('/users', UserController.store);
routes.put('/users', AuthHeader, UserController.update);

routes.post('/sessions', SessionController.store);

routes.get('/tasks', AuthHeader, TaskController.index);
routes.post('/tasks', AuthHeader, TaskController.store);
routes.put('/tasks/:task_id', AuthHeader, TaskController.update);
routes.delete('/tasks/:task_id', AuthHeader, TaskController.delete);

export default routes;
