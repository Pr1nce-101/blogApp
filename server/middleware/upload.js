import multer from 'multer'

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    file.mimetype.startsWith('image/') ? cb(null, true) : cb(new Error('Only image files are allowed')),
})

const single = upload.single('image')

// wraps multer so its errors come back as a normal JSON message
export function handleUpload(req, res, next) {
  single(req, res, (err) => {
    if (err) {
      const message = err.code === 'LIMIT_FILE_SIZE' ? 'That image is over 5 MB.' : err.message
      return res.status(400).json({ message })
    }
    next()
  })
}