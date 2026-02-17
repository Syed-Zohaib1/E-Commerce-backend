import multer from "multer";

// Memory storage: keeps file in memory (no disk writes)
const storage = multer.memoryStorage();

// File type validation
const fileFilter = (req, file, cb) => {
  const ext = file.originalname.split(".").pop().toLowerCase();
  if (!["jpg", "jpeg", "png"].includes(ext)) {
    return cb(new Error("Only images are allowed (.jpg, .jpeg, .png)"));
  }
  cb(null, true);
};

// Limit file size to 5MB per file
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
