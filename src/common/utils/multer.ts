import multer from 'multer';
import fs from 'fs';
import { MulterEnum } from '../enums/multer.enum';
// multer with dynamic location to storage 
export const upload = ({ storageKey = MulterEnum.DiskStorage, dist = 'general', }: { storageKey?: MulterEnum; dist?: string; } = {}) => {
    const storage =
        storageKey === MulterEnum.MemoryStorage ? multer.memoryStorage() : multer.diskStorage({
            destination(req, file, callback) {
                const uploadPath = `./uploads/${dist}`;
                fs.mkdirSync(uploadPath, { recursive: true });
                //! {recursive: true }
                // Create nested folders if they don't exist, and ignore if they already do
                callback(null, uploadPath);
            },
            filename(req, file, cb) {
                const sanitizedName = file.originalname.replace(/\s+/g, '-');
                const uniqueName = `${Date.now()}-${sanitizedName}`;
                cb(null, uniqueName);
            },
        });
    return multer({ storage });
};
