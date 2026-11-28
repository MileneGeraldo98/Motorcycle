import { MotorcycleController } from "../controllers/MotorcycleController.js";
import { MotorcycleService } from "../service/motorcycleService.js";
;
export class MotorcycleView {
    constructor() {
        this.selectedId = 0;
        this.formCreate = document.querySelector('#form-create');
        this.formUpdate = document.querySelector('#form-update');
        this.table = document.querySelector('#table-element');
        this.output = document.querySelector('#output');
        this.brand = document.querySelector('#marca');
        this.brandUpdate = document.querySelector('#marcaUpdate');
        this.model = document.querySelector('#modelo');
        this.modelUpdate = document.querySelector('#modeloUpdate');
        this.cc = document.querySelector('#cc');
        this.ccUpdate = document.querySelector('#ccUpdate');
        this.description = document.querySelector('#descricao');
        this.descriptionUpdate = document.querySelector('#descricaoUpdate');
        this.outputUpdate = document.querySelector('#outputUpdate');
    }
    onFormSubmit(handler) {
        this.formCreate.addEventListener('submit', handler);
    }
    onFormUpdate(handler) {
        this.formUpdate.addEventListener('submit', handler);
    }
    // CREATE
    getBrand() {
        return this.brand.value;
    }
    getModel() {
        return this.model.value;
    }
    getCC() {
        return this.cc.value;
    }
    getDescription() {
        return this.description.value;
    }
    // GET UPDATE
    getBrandUpdate() {
        return this.brandUpdate.value;
    }
    getModelUpdate() {
        return this.modelUpdate.value;
    }
    getCCUpdate() {
        return this.ccUpdate.value;
    }
    getDescriptionUpdate() {
        return this.descriptionUpdate.value;
    }
    getSelectedId() {
        return this.selectedId;
    }
    // SET UPDATE
    setOutput(text) {
        return this.output.textContent = text;
    }
    setBrandUpdate(text) {
        return this.brandUpdate.value = text;
    }
    setModelUpdate(text) {
        return this.modelUpdate.value = text;
    }
    setDescriptionUpdate(text) {
        return this.descriptionUpdate.value = text;
    }
    setCCUpdate(num) {
        return this.ccUpdate.value = num;
    }
    showRead() {
        document.querySelector('[data-page="read"]')?.click();
    }
    clearForm() {
        this.formCreate.reset();
    }
    clearFormUpdate() {
        this.formUpdate.reset();
    }
    showUpdate() {
        document.querySelector('[data-page="update"]')?.click();
    }
    // READ//
    renderTable(motos) {
        const motorcycleController = new MotorcycleController(new MotorcycleView(), new MotorcycleService());
        const tbody = this.table.tBodies[0] ?? this.table.createTBody();
        tbody.replaceChildren();
        for (const moto of motos) {
            const tr = tbody.insertRow();
            tr.insertCell().textContent = String(moto.id);
            tr.insertCell().textContent = moto.brand;
            tr.insertCell().textContent = moto.model;
            tr.insertCell().textContent = String(moto.cc);
            tr.insertCell().textContent = moto.description;
            const actionsCell = tr.insertCell();
            const editBtn = document.createElement("button");
            editBtn.textContent = "Editar";
            editBtn.addEventListener("click", () => {
                //motorcycleController.updateMotorcycle(Number (moto.id) ,  {brand: moto.brand, model:moto.model, cc: String(moto.cc), description: moto.description})
                this.selectedId = Number(moto.id);
                this.showUpdate();
                this.setBrandUpdate(moto.brand);
                this.setModelUpdate(moto.model);
                this.setCCUpdate(String(moto.cc));
                this.setDescriptionUpdate(moto.description);
            });
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Excluir";
            deleteBtn.addEventListener("click", () => {
                motorcycleController.deleteMotorcycle(Number(moto.id));
                location.reload();
            });
            actionsCell.append(editBtn, deleteBtn);
        }
    }
}
//# sourceMappingURL=motorcycleview.js.map