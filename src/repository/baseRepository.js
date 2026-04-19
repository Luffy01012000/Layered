class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data) {
    const result = await this.model.create(data);
    return result;
  }

  async findAll(options = {}, filter = {}) {
    const { limit, offset, sort, select, populate } = options;
    const query = this.model.find(filter);
    if (sort) query.sort(sort);
    if (limit) query.limit(limit);
    if (offset) query.skip(offset);
    if (select) query.select(select);
    if (populate) query.populate(populate);
    const result = await query.exec();
    return result;
  }

  async findById(id, options = {}) {
    const { select, populate } = options;
    const query = this.model.findById(id);
    if (select) query.select(select);
    if (populate) query.populate(populate);
    const result = await query.exec();
    return result;
  }

  async findOne(filter, options = {}) {
    const { select, populate } = options;
    const query = this.model.findOne(filter);
    if (select) query.select(select);
    if (populate) query.populate(populate);
    return await query.exec();
  }

  async updateById(id, data, options = {}) {
    const defaultOptions = {
      new: true,
      runValidators: true,
      ...options,
    };
    return await this.model.findByIdAndUpdate(
      id,
      { ...data, updatedAt: new Date() },
      defaultOptions
    );
  }

  async deleteById(id) {
    return await this.model.deleteById(id);
  }

  async count(filters = {}) {
    return await this.model.countDocuments(filters);
  }
}

export default BaseRepository;
