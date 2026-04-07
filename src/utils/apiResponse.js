export const success = (res, data = {}, message = 'Success', statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data });

export const created = (res, data = {}, message = 'Created successfully') =>
  res.status(201).json({ success: true, message, data });

export const paginated = (res, data, pagination) =>
  res.status(200).json({ success: true, data, pagination });

export const error = (res, message = 'Something went wrong', statusCode = 500) =>
  res.status(statusCode).json({ success: false, message });
