import type { MotorcycleListInterface, MotorcycleView } from "../views/motorcycleview.js";
import { MotorcycleService } from "../service/motorcycleService.js";
export declare class MotorcycleController {
    private view;
    private service;
    constructor(view: MotorcycleView, service: MotorcycleService);
    submitForm(): Promise<void>;
    submitFormupdate(): Promise<void>;
    displayMotorcycles(): Promise<void>;
    deleteMotorcycle(id: number): Promise<void>;
    updateMotorcycle(id: number, dados: MotorcycleListInterface): Promise<void>;
}
//# sourceMappingURL=MotorcycleController.d.ts.map