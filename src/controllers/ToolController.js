import ApiResponse from '../utils/apiResponse.js';
import { MESSAGES } from '../constants/messages.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

class ToolController {
  constructor(toolService) {
    this.toolService = toolService;
  }

  getAllTools = async (req, res) => {
    try {
      const { offset = 0, limit = 10, category, isPopular, search, sort } = req.query;
      const filter = {};

      if (category) {
        filter.category = category;
      }
      if (isPopular === 'true') {
        filter.isPopular = true;
      }

      const options = {
        ...(sort && { sort }),
        ...(limit && { limit: parseInt(limit) }),
        ...(offset && { offset: parseInt(offset) }),
      };

      let tools = [];
      if (search) {
        tools = await this.toolService.searchTools(search);
      } else {
        tools = await this.toolService.getAllTools(options, filter);
      }

      return ApiResponse.ok(res, tools, MESSAGES.TOOL.FETCHED_SUCCESSFULLY, {
        count: tools.length,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      return ApiResponse.error(
        res,
        HTTP_STATUS.INTERNAL_SERVER_ERROR,
        MESSAGES.ERROR,
        error.message
      );
    }
  };
}

export default ToolController;
