import { TurnosService } from './turnos.service';
import { Turno } from './turnosModel';
export declare class TurnosController {
    private readonly service;
    constructor(service: TurnosService);
    getAll(): Turno[];
    getMascotasQueNecesitanChequeoAnual(): string[];
    getByMascota(mascotaId: string): Turno[];
    getById(id: string): Turno;
    create(turno: Turno): Turno;
    update(id: string, data: Partial<Turno>): Turno;
    delete(id: string): {
        mensaje: string;
    };
}
