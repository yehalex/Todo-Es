export const validateTodoData = (req, res, next) => {
  const { name, content, creator, time, date } = req.body;
  const errors = [];

  // Required field validation
  if (!name || name.trim() === '') {
    errors.push('Name is required and cannot be empty');
  }

  if (!content || content.trim() === '') {
    errors.push('Content is required and cannot be empty');
  }

  if (!creator || creator.trim() === '') {
    errors.push('Creator is required and cannot be empty');
  }

  // Field length validation
  if (name && name.length > 255) {
    errors.push('Name must be less than 255 characters');
  }

  if (creator && creator.length > 255) {
    errors.push('Creator must be less than 255 characters');
  }

  if (req.body.location && req.body.location.length > 255) {
    errors.push('Location must be less than 255 characters');
  }

  // Time format validation (HH:MM or HH:MM:SS)
  if (time && time !== '') {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/;
    if (!timeRegex.test(time)) {
      errors.push('Time must be in HH:MM or HH:MM:SS format');
    }
  }

  // Date format validation (YYYY-MM-DD)
  if (date && date !== '') {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
      errors.push('Date must be in YYYY-MM-DD format');
    } else {
      // Check if date is valid
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime()) || parsedDate.toISOString().split('T')[0] !== date) {
        errors.push('Date must be a valid date');
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  next();
};

export const validateIdParam = (req, res, next) => {
  const { id } = req.params;
  
  if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID parameter. ID must be a positive integer'
    });
  }

  next();
};

export const validateCreatorParam = (req, res, next) => {
  const { creator } = req.params;
  
  if (!creator || creator.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Creator parameter is required and cannot be empty'
    });
  }

  next();
};

export default {
  validateTodoData,
  validateIdParam,
  validateCreatorParam
};
