import multer from 'multer';
import path from 'path';
import HttpError from '../helpers/HttpError.js';


const destination = path.resolve("temp");

const storage = multer.diskStorage({
    destination, filename: (req, file, cb) => { 
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const filename = `${file.fieldname}_${uniqueSuffix}${path.extname(file.originalname)}`;
        cb(null, filename);
     }
    }
);

const limits = {
    fileSize: 5 * 1024 * 1024 // 5MB
};

const fileFilter = (req, file, cb) => {
    const extension = file.originalname.split('.').pop().toLowerCase();
    if (extension === "exe") {
        return cb(HttpError(400, ".exe files are not allowed"), false);
    }
    cb(null, true);
};

const upload = multer({ storage, limits, fileFilter });

export default upload;