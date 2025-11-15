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
exports.MascotasService = void 0;
const common_1 = require("@nestjs/common");
const tratamientos_service_1 = require("../tratamientos/tratamientos.service");
const turnos_service_1 = require("../turnos/turnos.service");
let MascotasService = class MascotasService {
    turnosService;
    tratamientosService;
    mascotas = [{
            id: "m1",
            nombre: "Julia",
            especie: "perro",
            raza: "Labrador",
            edad: 3,
            duenoId: "c1",
            historial: []
        },
        {
            id: "m2",
            nombre: "Tomy",
            especie: "gato",
            raza: "Siames",
            edad: 2,
            duenoId: "c2",
            historial: []
        },
        {
            id: "m3",
            nombre: "Tomy",
            especie: "gato",
            raza: "Siames",
            edad: 2,
            duenoId: "c2",
            historial: []
        },
        {
            id: "m4",
            nombre: "Toto",
            especie: "carpincho",
            raza: "agua dulce",
            edad: 2,
            duenoId: "c2",
            historial: []
        }];
    constructor(turnosService, tratamientosService) {
        this.turnosService = turnosService;
        this.tratamientosService = tratamientosService;
    }
    getAll() {
        return this.mascotas;
    }
    getById(id) {
        const mascota = this.mascotas.find(m => m.id == id);
        if (!mascota)
            throw new common_1.NotFoundException('Mascota no encontrada');
        return mascota;
    }
    create(mascotas) {
        let newmascota = {
            "id": mascotas.id,
            "nombre": mascotas.nombre,
            "especie": mascotas.especie,
            "raza": mascotas.raza,
            "edad": mascotas.edad,
            "duenoId": mascotas.duenoId,
            "historial": [],
        };
        this.mascotas.push(newmascota);
        return newmascota;
    }
    update(id, data) {
        const index = this.mascotas.findIndex(m => m.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Mascota no encontrada');
        this.mascotas[index] = { ...this.mascotas[index], ...data };
        return this.mascotas[index];
    }
    delete(id) {
        const index = this.mascotas.findIndex(m => m.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Mascota no encontrada');
        this.mascotas.splice(index, 1);
        return { mensaje: 'Mascota eliminada' };
    }
    getHistorial(mascotaId) {
        const turnos = this.turnosService.getByMascota(mascotaId);
        const tratamientos = this.tratamientosService.getByMascota(mascotaId);
        return { mascotaId, turnos, tratamientos };
    }
};
exports.MascotasService = MascotasService;
exports.MascotasService = MascotasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)((0, common_1.forwardRef)(() => turnos_service_1.TurnosService))),
    __metadata("design:paramtypes", [turnos_service_1.TurnosService,
        tratamientos_service_1.TratamientosService])
], MascotasService);
//# sourceMappingURL=mascotas.service.js.map