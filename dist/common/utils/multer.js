"use strict";
// import multer from 'multer';
// import fs from 'fs';
// import { MulterEnum } from '../enums/multer.enum';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
// // multer with dynamic location to storage 
// export const upload = ({ storageKey = MulterEnum.DiskStorage, dist = 'general', }: { storageKey?: MulterEnum; dist?: string; } = {}) => {
//     const storage =storageKey === MulterEnum.MemoryStorage ? multer.memoryStorage() : multer.diskStorage({
//             destination(req, file, callback) {
//                 const uploadPath = `./uploads/${dist}`;
//                 fs.mkdirSync(uploadPath, { recursive: true });
//                 //! {recursive: true }
//                 // Create nested folders if they don't exist, and ignore if they already do
//                 callback(null, uploadPath);
//             },
//             filename(req, file, cb) {
//                 const sanitizedName = file.originalname.replace(/\s+/g, '-');
//                 const uniqueName = `${Date.now()}-${sanitizedName}`;
//                 cb(null, uniqueName);
//             },
//         });
//     return multer({ storage });
// };
const os_1 = require("os");
const multer_1 = __importDefault(require("multer"));
const multer_enum_1 = require("../enums/multer.enum");
const upload = ({ KeyStorage = multer_enum_1.MulterEnum.DiskStorage }) => {
    const storage = KeyStorage == multer_enum_1.MulterEnum.MemoryStorage ? multer_1.default.memoryStorage() : multer_1.default.diskStorage({
        destination(req, file, callback) {
            callback(null, (0, os_1.tmpdir)());
        },
        filename(req, file, callback) {
            let uniqueName = `${Date.now()}-${file.originalname}`;
            callback(null, uniqueName);
        },
    });
    return (0, multer_1.default)({ storage });
};
exports.upload = upload;
//# sourceMappingURL=multer.js.map