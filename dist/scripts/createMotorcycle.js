import { MotorcycleController } from "../controllers/MotorcycleController.js";
import { MotorcycleService } from "../service/motorcycleService.js";
import { MotorcycleView } from "../views/motorcycleview.js";
(async () => {
    const motorcycleView = new MotorcycleView();
    const motorcycleService = new MotorcycleService();
    const motorcycleController = new MotorcycleController(motorcycleView, motorcycleService);
    await motorcycleController.submitForm();
    await motorcycleController.displayMotorcycles();
    await motorcycleController.submitFormupdate();
})();
//# sourceMappingURL=createMotorcycle.js.map