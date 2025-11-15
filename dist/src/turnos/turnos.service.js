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
exports.TurnosService = void 0;
const common_1 = require("@nestjs/common");
const mascotas_service_1 = require("../mascotas/mascotas.service");
let TurnosService = class TurnosService {
    mascotasService;
    turnos = [{
            id: "turn1",
            mascotaId: "m1",
            fecha: new Date("2025-02-01"),
            motivo: "chequeo anual",
            veterinario: "Dr. López"
        },
        {
            id: "turn2",
            mascotaId: "m2",
            fecha: new Date("2025-02-15"),
            motivo: "vacunación",
            veterinario: "Dra. Sánchez"
        },
        {
            id: "turn3",
            mascotaId: "m1",
            fecha: new Date("2025-02-15"),
            motivo: "charlar sobre dieta",
            veterinario: "Dra. Sánchez"
        },
        {
            id: "turn88",
            mascotaId: "m4",
            fecha: new Date("2024-02-15"),
            motivo: "charlar sobre dieta",
            veterinario: "Dra. Sánchez"
        }];
    constructor(mascotasService) {
        this.mascotasService = mascotasService;
    }
    getAll() {
        return this.turnos;
    }
    getById(id) {
        const t = this.turnos.find(x => x.id === id);
        if (!t)
            throw new common_1.NotFoundException('Turno no encontrado');
        return t;
    }
    getByMascota(mascotaId) {
        return this.turnos.filter(t => t.mascotaId === mascotaId);
    }
    create(t) {
        const fechaTurno = new Date(t.fecha);
        if (fechaTurno < new Date()) {
            throw new common_1.BadRequestException('No se pueden agendar turnos en fechas pasadas');
        }
        const newTurno = {
            id: t.id,
            mascotaId: t.mascotaId,
            fecha: fechaTurno,
            motivo: t.motivo,
            veterinario: t.veterinario
        };
        this.turnos.push(newTurno);
        return newTurno;
    }
    update(id, data) {
        const index = this.turnos.findIndex(x => x.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Turno no encontrado');
        this.turnos[index] = { ...this.turnos[index], ...data };
        return this.turnos[index];
    }
    delete(id) {
        const index = this.turnos.findIndex(x => x.id == id);
        if (index == -1)
            throw new common_1.NotFoundException('Turno no encontrado');
        this.turnos.splice(index, 1);
        return { mensaje: 'Turno eliminado' };
    }
    getMascotasQueNecesitanChequeoAnual() {
        const turnosPorMascota = new Map();
        this.turnos.forEach((turno) => {
            if (!turnosPorMascota.has(turno.mascotaId)) {
                turnosPorMascota.set(turno.mascotaId, []);
            }
            turnosPorMascota.get(turno.mascotaId).push(turno);
        });
        const resultado = [];
        const ahora = new Date();
        for (const [mascotaId, turnos] of turnosPorMascota.entries()) {
            const mascota = this.mascotasService.getById(mascotaId);
            const chequeos = turnos.filter((t) => t.motivo.toLowerCase() === "chequeo anual");
            if (chequeos.length === 0) {
                resultado.push({
                    id: mascotaId,
                    nombre: mascota.nombre,
                    especie: mascota.especie,
                    necesitaChequeo: true,
                    motivo: "Nunca tuvo chequeo anual"
                });
                continue;
            }
            const ultimoChequeo = chequeos.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())[0];
            const unAnioDespues = new Date(ultimoChequeo.fecha);
            unAnioDespues.setFullYear(unAnioDespues.getFullYear() + 1);
            if (ahora > unAnioDespues) {
                resultado.push({
                    id: mascotaId,
                    nombre: mascota.nombre,
                    especie: mascota.especie,
                    necesitaChequeo: true,
                    motivo: "Pasó más de un año del último chequeo",
                    ultimoChequeo: ultimoChequeo.fecha
                });
            }
        }
        return resultado;
    }
};
exports.TurnosService = TurnosService;
exports.TurnosService = TurnosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)((0, common_1.forwardRef)(() => mascotas_service_1.MascotasService))),
    __metadata("design:paramtypes", [mascotas_service_1.MascotasService])
], TurnosService);
//# sourceMappingURL=turnos.service.js.map