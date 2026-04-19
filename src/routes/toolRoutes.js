import { Router } from 'express';
import ToolController from '../controllers/ToolController.js';
import ToolRepository from '../repository/toolRepository.js';
import ToolService from '../services/toolService.js';

const toolRepository = new ToolRepository();
const toolService = new ToolService(toolRepository);

const toolController = new ToolController(toolService);
const router = Router();

router.get('/', toolController.getAllTools);

export default router;
