class ToolService {
  constructor(toolRepository) {
    this.toolRepository = toolRepository;
  }

  async createTool(toolName) {
    try {
      const existingTool = await this.toolRepository.findByName(toolName);
      if (existingTool) {
        throw new Error('Tool already exists');
      }
      return await this.toolRepository.create({ name: toolName });
    } catch (error) {
      throw new Error(`Error creating tool: ${error.message}`);
    }
  }

  async getAllTools(options, filter) {
    try {
      return await this.toolRepository.findAll(options, filter);
    } catch (error) {
      throw new Error(`Error fetching tools: ${error.message}`);
    }
  }
  async searchTools(search) {
    try {
      return await this.toolRepository.findOne(search);
    } catch (error) {
      throw new Error(`Error fetching tools: ${error.message}`);
    }
  }
}

export default ToolService;
