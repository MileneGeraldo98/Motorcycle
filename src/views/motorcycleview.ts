import { MotorcycleController } from "../controllers/MotorcycleController.js";
import { MotorcycleService } from "../service/motorcycleService.js";

// cspell:disable
export interface MotorcycleListInterface {
    id: number | string;
    brand: string;
    model: string;
    cc: number;
    description: string;
};



 export type MotorcycleCreateInterface = Omit<MotorcycleListInterface, "id">;


export class MotorcycleView {
    private formCreate: HTMLFormElement
    private formUpdate: HTMLFormElement
    private table: HTMLTableElement
    private output: HTMLOutputElement
    private outputUpdate: HTMLOutputElement
    private brand: HTMLInputElement
    private brandUpdate: HTMLInputElement
    private model: HTMLInputElement
    private cc: HTMLInputElement
    private description: HTMLInputElement
    private modelUpdate: HTMLInputElement
    private descriptionUpdate: HTMLInputElement
    private ccUpdate: HTMLInputElement
    private selectedId: number = 0

    constructor () {
        this.formCreate = document.querySelector<HTMLFormElement>('#form-create')!
        this.formUpdate = document.querySelector<HTMLFormElement>('#form-update')!
        this.table = document.querySelector<HTMLTableElement>('#table-element')!
        this.output = document.querySelector<HTMLOutputElement>('#output')!
        this.brand = document.querySelector<HTMLInputElement>('#marca')!
        this.brandUpdate = document.querySelector<HTMLInputElement>('#marcaUpdate')!
        this.model = document.querySelector<HTMLInputElement>('#modelo')!
        this.modelUpdate = document.querySelector<HTMLInputElement>('#modeloUpdate')!
        this.cc = document.querySelector<HTMLInputElement>('#cc')!
        this.ccUpdate = document.querySelector<HTMLInputElement>('#ccUpdate')!
        this.description = document.querySelector<HTMLInputElement>('#descricao')!
        this.descriptionUpdate = document.querySelector<HTMLInputElement>('#descricaoUpdate')!
        this.outputUpdate = document.querySelector<HTMLOutputElement>('#outputUpdate')!
    }


    onFormSubmit(handler: (event: SubmitEvent) => void) {
        this.formCreate.addEventListener('submit', handler)
    }

    onFormUpdate(handler: (event: SubmitEvent ) => void) {
        this.formUpdate.addEventListener('submit', handler)
    }

    // CREATE

    getBrand() {
        return this.brand.value!
    }

    getModel(){
        return this.model.value!
    }

    getCC() {
        return this.cc.value!
    }

    getDescription(): string{
        return this.description.value!
    }

    // GET UPDATE

     getBrandUpdate() {
        return this.brandUpdate.value!
    }

    getModelUpdate(){
        return this.modelUpdate.value!
    }

    getCCUpdate() {
        return this.ccUpdate.value!
    }

    getDescriptionUpdate(): string{
        return this.descriptionUpdate.value!
    }
    
    getSelectedId(): number {
    return this.selectedId
}



    // SET UPDATE

    setOutput(text: string):string {
        return this.output.textContent = text
    }

    setBrandUpdate(text: string):string {
        return this.brandUpdate.value = text
    }


    setModelUpdate(text: string):string {
        return this.modelUpdate.value = text
    }

    setDescriptionUpdate(text: string):string {
        return this.descriptionUpdate.value = text
    }

    setCCUpdate(num: string): string{
        return this.ccUpdate.value! = num
    }
    


    showRead() {
    document.querySelector<HTMLButtonElement>('[data-page="read"]')?.click()
    }

    clearForm() {
    this.formCreate.reset()
    }

    clearFormUpdate() {
    this.formUpdate.reset()
    }


    showUpdate() {
    document.querySelector<HTMLButtonElement>('[data-page="update"]')?.click()
}


    // READ//

    renderTable(motos: MotorcycleListInterface[]){
        const motorcycleController = new MotorcycleController(new MotorcycleView(), new MotorcycleService())
        const tbody = this.table.tBodies[0] ?? this.table.createTBody()
        tbody.replaceChildren()
        for (const moto of motos){
            const tr = tbody.insertRow()
            tr.insertCell().textContent = String(moto.id)
            tr.insertCell().textContent = moto.brand
            tr.insertCell().textContent = moto.model
            tr.insertCell().textContent = String(moto.cc)
            tr.insertCell().textContent = moto.description

        const actionsCell = tr.insertCell() 

        const editBtn = document.createElement("button")
        editBtn.textContent = "Editar"
        editBtn.addEventListener("click", () => {
          //motorcycleController.updateMotorcycle(Number (moto.id) ,  {brand: moto.brand, model:moto.model, cc: String(moto.cc), description: moto.description})
            this.selectedId = Number (moto.id)
            this.showUpdate()
            this.setBrandUpdate(moto.brand)
            this.setModelUpdate(moto.model)
            this.setCCUpdate(String(moto.cc))
            this.setDescriptionUpdate(moto.description)


        })


        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Excluir"
        deleteBtn.addEventListener("click", () => {
            motorcycleController.deleteMotorcycle(Number(moto.id))
            location.reload()
        })


        actionsCell.append(editBtn, deleteBtn)

    }}}