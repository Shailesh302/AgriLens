export function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
}

export function notFound(_req, res) {
  res.status(404).json({ success: false, message: 'Route not found' })
}

export function errorHandler(error, _req, res, _next) {
  const status = error.status || 500
  if (status >= 500) console.error(error)
  res.status(status).json({
    success: false,
    message: status >= 500 ? 'Something went wrong on the server' : error.message
  })
}
