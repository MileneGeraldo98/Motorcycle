import type { MotorcycleCreateInterface, MotorcycleListInterface } from "../views/motorcycleview";
export declare class MotorcycleService {
    getAll(): Promise<any>;
    postMotorcycle(motorcycle: MotorcycleCreateInterface): Promise<Response>;
    updateMotorcycle(id: number, dados: MotorcycleListInterface): Promise<Response>;
    deleteMotorcycle(id: number): Promise<Response>;
}
//# sourceMappingURL=motorcycleService.d.ts.map