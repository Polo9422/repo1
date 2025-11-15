import { Tratamiento } from './tratamientosModel';
import { MedicamentosService } from 'src/medicamentos/medicamentos.service';
export declare class TratamientosService {
    private readonly medicamentosService;
    private tratamientos;
    constructor(medicamentosService: MedicamentosService);
    getAll(): Tratamiento[];
    getByMascota(mascotaId: string): Tratamiento[];
    getById(id: string): Tratamiento;
    create(t: Tratamiento): Tratamiento;
    update(id: string, data: Partial<Tratamiento>): Tratamiento;
    delete(id: string): {
        mensaje: string;
    };
    agregarMedicamento(tratamientoId: string, medicamentoId: string): Tratamiento;
}
