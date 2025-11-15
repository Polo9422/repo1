"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MedicamentosController = void 0;
const common_1 = require("@nestjs/common");
const medicamentos_service_1 = require("./medicamentos.service");
const medicamentosModel_1 = require("./medicamentosModel");
const tratamientos_service_1 = require("../tratamientos/tratamientos.service");
let MedicamentosController = class MedicamentosController {
    service;
    tratamientosService;
    constructor(service, tratamientosService) {
        this.service = service;
        this.tratamientosService = tratamientosService;
    }
    getAll() {
        return this.service.getAll();
    }
    getById(id) {
        return this.service.getById(id);
    }
    create(m) {
        return this.service.create(m);
    }
    agregarMed(id, medId) {
        return this.tratamientosService.agregarMedicamento(id, medId);
    }
    update(id, data) {
        return this.service.update(id, data);
    }
    delete(id) {
        return this.service.delete(id);
    }
};
exports.MedicamentosController = MedicamentosController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "getById", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [medicamentosModel_1.Medicamento]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/medicamentos/:medId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('medId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "agregarMed", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "delete", null);
exports.MedicamentosController = MedicamentosController = __decorate([
    (0, common_1.Controller)('medicamentos'),
    __metadata("design:paramtypes", [medicamentos_service_1.MedicamentosService,
        tratamientos_service_1.TratamientosService])
], MedicamentosController);
//# sourceMappingURL=medicamentos.controller.js.map