"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const taxi_controller_1 = require("../controllers/taxi.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.get('/', taxi_controller_1.getAllTaxis);
router.get('/:id', taxi_controller_1.getTaxi);
router.post('/', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), taxi_controller_1.createTaxi);
router.put('/:id', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), taxi_controller_1.updateTaxi);
router.delete('/:id', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), taxi_controller_1.deleteTaxi);
exports.default = router;
