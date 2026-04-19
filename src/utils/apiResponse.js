import { HTTP_STATUS } from '../constants/httpStatus.js';

class ApiResponse {
  /**
   * Send a successful response with data
   * @param {Object} res - Express response object
   * @param {Number} statusCode - HTTP status code
   * @param {String} message - Response message
   * @param {*} data - Response data
   * @param {Object} meta - Additional metadata
   * @returns {Object} JSON response
   */
  static success(res, statusCode = HTTP_STATUS.OK, message = 'Success', data = null, meta = null) {
    const response = {
      success: true,
      message,
      ...(data !== null && data !== undefined && { data }),
      ...(meta !== null && meta !== undefined && { meta }),
    };
    return res.status(statusCode).json(response);
  }

  /**
   * Send a successful response (201)
   * @param {Object} res - Express response object
   * @param {*} data - Created resource data
   * @param {String} message - Response message
   * @returns {Object} JSON response
   */
  static created(res, data = null, message = 'Resource created successfully') {
    return this.success(res, HTTP_STATUS.CREATED, message, data);
  }

  /**
   * Send a successful response (200)
   * @param {Object} res - Express response object
   * @param {*} data - Response data
   * @param {String} message - Response message
   * @param {Object} meta - Additional metadata
   * @returns {Object} JSON response
   */
  static ok(res, data = null, message = 'Success', meta = null) {
    return this.success(res, HTTP_STATUS.OK, message, data, meta);
  }

  /**
   * Send an error response
   * @param {Object} res - Express response object
   * @param {Number} statusCode - HTTP status code
   * @param {String} message - Error message
   * @param {*} error - Error details
   * @returns {Object} JSON response
   */
  static error(
    res,
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message = 'Internal Server Error',
    error = null
  ) {
    const response = {
      success: false,
      message,
      ...(error && { error }),
    };
    return res.status(statusCode).json(response);
  }
}

export default ApiResponse;
