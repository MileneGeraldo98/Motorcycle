import type { MotorcycleListInterface, MotorcycleView } from "../views/motorcycleview.js";
import {MotorcycleService} from "../service/motorcycleService.js"

export class MotorcycleController {
    private view: MotorcycleView

    private service: MotorcycleService


    constructor(view: MotorcycleView, service: MotorcycleService){
        this.view = view
        this.service = service
    }


    //CREATE//

   async submitForm() {
        this.view.onFormSubmit(async (event)=> {
        event.preventDefault();

        const brand = this.view.getBrand()
        const model = this.view.getModel()
        const cc = Number(this.view.getCC());
        const description = this.view.getDescription()

        const motorcycleCreate = {
            brand:brand,
            model:model,
            cc:Number(cc),
            description:description

        }

        await this.service.postMotorcycle(motorcycleCreate)
            this.view.setOutput(JSON.stringify(motorcycleCreate)) 
            
            this.view.clearForm()
            this.view.showRead()
    })

    }

    // UPDATE //

    async submitFormupdate() {
        this.view.onFormUpdate(async (event)=> {
        event.preventDefault();

        const brandUpdate = this.view.getBrandUpdate()
        const modelUpdate = this.view.getModelUpdate()
        const ccUpdate = Number(this.view.getCCUpdate());
        const descriptionUpdate = this.view.getDescriptionUpdate()
        const selectID = this.view.getSelectedId()

        const motorcycleUpdate = {
            id: selectID,
            brand:brandUpdate,
            model:modelUpdate,
            cc:Number(ccUpdate),
            description:descriptionUpdate

        }

        await this.service.updateMotorcycle(selectID, motorcycleUpdate)
            this.view.setOutput(JSON.stringify(motorcycleUpdate)) 
            
            this.view.clearFormUpdate()

        await this.displayMotorcycles()
            this.view.showRead()
    })

    }
    

    async displayMotorcycles() {
        const result = await this.service.getAll()
        console.log(result)
        this.view.renderTable(result)   
    }

    async deleteMotorcycle(id:number) {
        this.service.deleteMotorcycle(id)
    }

    async updateMotorcycle(id: number, dados: MotorcycleListInterface) {
        console.log(id)
        this.service.updateMotorcycle(id, dados)

    }



}




