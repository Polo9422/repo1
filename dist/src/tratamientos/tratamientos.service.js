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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TratamientosService = void 0;
const common_1 = require("@nestjs/common");
const medicamentos_service_1 = require("../medicamentos/medicamentos.service");
let TratamientosService = class TratamientosService {
    medicamentosService;
    tratamientos = [{
            id: "t1",
            mascotaId: "m1",
            descripcion: "Infección en la piel",
            fecha: new Date("2025-01-05"),
            medicamento: ["med1"]
        },
        {
            id: "t2",
            mascotaId: "m1",
            descripcion: "Desparasitación",
            fecha: new Date("2025-03-01"),
            medicamento: ["med2"]
        },
        {
            id: "t3",
            mascotaId: "m2",
            descripcion: "Control general",
            fecha: new Date("2025-02-10"),
            medicamento: []
        }];
    constructor(medicamentosService) {
        this.medicamentosService = medicamentosService;
    }
    getAll() {
        return this.tratamientos;
    }
    getByMascota(mascotaId) {
        return this.tratamientos.filter(t => t.mascotaId == mascotaId);
    }
    getById(id) {
        const t = this.tratamientos.filter(x => x.id == id);
        if (!t)
            throw new common_1.NotFoundException('Tratamiento no encontrado');
        return t[0];
    }
    create(t) {
        let newtratamiento = {
            "id": t.id,
            "mascotaId": t.mascotaId,
            "descripcion": t.descripcion,
            "fecha": t.fecha,
            "medicamento": t.medicamento ?? []
        };
        this.tratamientos.push(newtratamiento);
        return newtratamiento;
    }
    update(id, data) {
        const index = this.tratamientos.findIndex(x => x.id == id);
        if (index === -1)
            throw new common_1.NotFoundException('Tratamiento no encontrado');
        this.tratamientos[index] = { ...this.tratamientos[index], ...data };
        return this.tratamientos[index];
    }
    delete(id) {
        const index = this.tratamientos.findIndex(x => x.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Tratamiento no encontrado');
        this.tratamientos.splice(index, 1);
        return { mensaje: 'Tratamiento eliminado' };
    }
    agregarMedicamento(tratamientoId, medicamentoId) {
        const tratamiento = this.tratamientos.find(t => t.id === tratamientoId);
        if (!tratamiento)
            throw new common_1.NotFoundException('Tratamiento no encontrado');
        if (!this.medicamentosService.getById(medicamentoId))
            throw new common_1.NotFoundException('Medicamento no encontrado');
        if (!tratamiento.medicamento) {
            tratamiento.medicamento = [];
        }
        tratamiento.medicamento.push(medicamentoId);
        return tratamiento;
    }
};
exports.TratamientosService = TratamientosService;
exports.TratamientosService = TratamientosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [medicamentos_service_1.MedicamentosService])
], TratamientosService);
//# sourceMappingURL=tratamientos.service.js.map