import { Medicamento } from './medicamentosModel';
export declare class MedicamentosService {
    private medicamentos;
    getAll(): Medicamento[];
    getById(id: string): Medicamento;
    create(medicamento: Medicamento): Medicamento;
    update(id: string, data: Partial<Medicamento>): Medicamento;
    delete(id: string): {
        mensaje: string;
    };
}
