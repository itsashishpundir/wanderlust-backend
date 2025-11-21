"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const package_controller_1 = require("../controllers/package.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.get('/', package_controller_1.getAllPackages);
router.get('/:id', package_controller_1.getPackage);
router.post('/', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), package_controller_1.createPackage);
router.put('/:id', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), package_controller_1.updatePackage);
router.delete('/:id', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), package_controller_1.deletePackage);
exports.default = router;
