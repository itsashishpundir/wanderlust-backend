"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTaxi = exports.updateTaxi = exports.createTaxi = exports.getTaxi = exports.getAllTaxis = void 0;
const prisma_1 = __importDefault(require("../prisma"));
const getAllTaxis = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { type } = req.query;
    const query = {};
    if (type) {
        query.type = { contains: type, mode: 'insensitive' };
    }
    const taxis = yield prisma_1.default.taxi.findMany({
        where: query,
    });
    res.status(200).json({ taxis });
});
exports.getAllTaxis = getAllTaxis;
const getTaxi = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const taxi = yield prisma_1.default.taxi.findUnique({ where: { id } });
    if (!taxi) {
        return res.status(404).json({ message: 'Taxi not found' });
    }
    res.status(200).json({ taxi });
});
exports.getTaxi = getTaxi;
const createTaxi = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const taxi = yield prisma_1.default.taxi.create({ data: req.body });
    res.status(201).json({ taxi });
});
exports.createTaxi = createTaxi;
const updateTaxi = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const taxi = yield prisma_1.default.taxi.update({ where: { id }, data: req.body });
    res.status(200).json({ taxi });
});
exports.updateTaxi = updateTaxi;
const deleteTaxi = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    yield prisma_1.default.taxi.delete({ where: { id } });
    res.status(200).json({ message: 'Taxi deleted' });
});
exports.deleteTaxi = deleteTaxi;
