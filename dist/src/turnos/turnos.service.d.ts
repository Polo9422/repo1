import { Turno } from './turnosModel';
import { MascotasService } from 'src/mascotas/mascotas.service';
export declare class TurnosService {
    private readonly mascotasService;
    private turnos;
    constructor(mascotasService: MascotasService);
    getAll(): Turno[];
    getById(id: string): Turno;
    getByMascota(mascotaId: string): Turno[];
    create(t: Turno): Turno;
    update(id: string, data: Partial<Turno>): Turno;
    delete(id: string): {
        mensaje: string;
    };
    getMascotasQueNecesitanChequeoAnual(): string[];
}
