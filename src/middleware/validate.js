import { body, validationResult } from 'express-validator'

export const validateOrden = [
  body('id_usuario')
    .notEmpty().withMessage('El id del usuario es obligatorio')
    .isInt().withMessage('El id del usuario debe ser un número entero'),
  body('estado')
    .optional()
    .isString().withMessage('El estado debe ser texto'),
  body('total')
    .notEmpty().withMessage('El total es obligatorio')
    .isFloat({ min: 0 }).withMessage('El total debe ser un número positivo'),

  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }
    next()
  }
]