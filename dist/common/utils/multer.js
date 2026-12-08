"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const fs_1 = __importDefault(require("fs"));
const multer_enum_1 = require("../enums/multer.enum");
// multer with dynamic location to storage 
const upload = ({ storageKey = multer_enum_1.MulterEnum.DiskStorage, dist = 'general', } = {}) => {
    const storage = storageKey === multer_enum_1.MulterEnum.MemoryStorage ? multer_1.default.memoryStorage() : multer_1.default.diskStorage({
        destination(req, file, callback) {
            const uploadPath = `./uploads/${dist}`;
            fs_1.default.mkdirSync(uploadPath, { recursive: true });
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
    return (0, multer_1.default)({ storage });
};
exports.upload = upload;
//# sourceMappingURL=multer.js.map