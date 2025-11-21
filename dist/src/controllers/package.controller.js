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
exports.deletePackage = exports.updatePackage = exports.createPackage = exports.getPackage = exports.getAllPackages = void 0;
const prisma_1 = __importDefault(require("../prisma"));
const getAllPackages = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { category, location } = req.query;
    const query = {};
    if (category) {
        query.category = category;
    }
    if (location) {
        query.location = { contains: location, mode: 'insensitive' };
    }
    const packages = yield prisma_1.default.package.findMany({
        where: query,
    });
    res.status(200).json({ packages });
});
exports.getAllPackages = getAllPackages;
const getPackage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const pkg = yield prisma_1.default.package.findUnique({ where: { id } });
    if (!pkg) {
        return res.status(404).json({ message: 'Package not found' });
    }
    res.status(200).json({ package: pkg });
});
exports.getPackage = getPackage;
const createPackage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const pkg = yield prisma_1.default.package.create({ data: req.body });
    res.status(201).json({ package: pkg });
});
exports.createPackage = createPackage;
const updatePackage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const pkg = yield prisma_1.default.package.update({ where: { id }, data: req.body });
    res.status(200).json({ package: pkg });
});
exports.updatePackage = updatePackage;
const deletePackage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    yield prisma_1.default.package.delete({ where: { id } });
    res.status(200).json({ message: 'Package deleted' });
});
exports.deletePackage = deletePackage;
