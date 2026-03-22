// middleware/errorHandler.js
export function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${err.message}`)
  if (err.message?.includes('UNIQUE'))        return res.status(409).json({ ok:false, message:'Ya existe un registro con ese valor.' })
  if (err.message?.includes('FOREIGN KEY'))   return res.status(400).json({ ok:false, message:'Referencia inválida.' })
  res.status(err.status || 500).json({
    ok: false,
    message: process.env.NODE_ENV === 'production' ? 'Error interno' : err.message,
  })
}
