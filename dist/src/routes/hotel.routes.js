"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const hotel_controller_1 = require("../controllers/hotel.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.get('/', hotel_controller_1.getAllHotels);
router.get('/:id', hotel_controller_1.getHotel);
router.post('/', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), hotel_controller_1.createHotel);
router.put('/:id', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), hotel_controller_1.updateHotel);
router.delete('/:id', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), hotel_controller_1.deleteHotel);
exports.default = router;
