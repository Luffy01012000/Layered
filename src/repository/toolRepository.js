import BaseRepository from './baseRepository.js';
import Tool from '../models/toolModel.js';

class ToolRepository extends BaseRepository {
  constructor() {
    super(Tool);
  }

  /**
   * This function is used to find a tool by name
   * @param {*} name - Tool name
   * @returns
   */
  async findByName(name) {
    return await this.findOne({ name });
  }
  async findByCategory(category) {
    return await Tool.findByCategory(category);
  }
  async findByPopularity() {
    return await Tool.findByPopularity();
  }

  async search(searchQuery) {
    return await this.findAll(
      {
        $or: [
          { name: { $regex: searchQuery, $options: 'i' } },
          { description: { $regex: searchQuery, $options: 'i' } },
          { tags: { $in: [new RegExp(searchQuery, 'i')] } },
        ],
      },
      { sort: { createdAt: -1 } }
    );
  }
  async createTool(payload) {
    try {
      return await this.create(payload);
    } catch (err) {}
  }
}

export default ToolRepository;
