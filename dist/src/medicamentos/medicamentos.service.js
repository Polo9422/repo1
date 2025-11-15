"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MedicamentosService = void 0;
const common_1 = require("@nestjs/common");
let MedicamentosService = class MedicamentosService {
    medicamentos = [{
            id: "med1",
            nombre: "Baytril",
            dosis: "5mg",
            stock: 20,
            fechaVencimiento: new Date("2026-01-01")
        },
        {
            id: "med2",
            nombre: "Ivermectina",
            dosis: "10mg",
            stock: 35,
            fechaVencimiento: new Date("2026-05-10")
        }];
    getAll() {
        return this.medicamentos;
    }
    getById(id) {
        const med = this.medicamentos.find(m => m.id == id);
        if (!med)
            throw new common_1.NotFoundException('Medicamento no encontrado');
        return med;
    }
    create(medicamento) {
        const newMedicamento = {
            id: medicamento.id,
            nombre: medicamento.nombre,
            dosis: medicamento.dosis,
            stock: medicamento.stock,
            fechaVencimiento: medicamento.fechaVencimiento
        };
        this.medicamentos.push(newMedicamento);
        return newMedicamento;
    }
    update(id, data) {
        const index = this.medicamentos.findIndex(m => m.id == id);
        if (index === -1)
            throw new common_1.NotFoundException('Medicamento no encontrado');
        this.medicamentos[index] = { ...this.medicamentos[index], ...data };
        return this.medicamentos[index];
    }
    delete(id) {
        const index = this.medicamentos.findIndex(m => m.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Medicamento no encontrado');
        this.medicamentos.splice(index, 1);
        return { mensaje: 'Medicamento eliminado' };
    }
};
exports.MedicamentosService = MedicamentosService;
exports.MedicamentosService = MedicamentosService = __decorate([
    (0, common_1.Injectable)()
], MedicamentosService);
//# sourceMappingURL=medicamentos.service.js.map