export interface MotorcycleListInterface {
    id: number | string;
    brand: string;
    model: string;
    cc: number;
    description: string;
}
export type MotorcycleCreateInterface = Omit<MotorcycleListInterface, "id">;
export declare class MotorcycleView {
    private formCreate;
    private formUpdate;
    private table;
    private output;
    private outputUpdate;
    private brand;
    private brandUpdate;
    private model;
    private cc;
    private description;
    private modelUpdate;
    private descriptionUpdate;
    private ccUpdate;
    private selectedId;
    constructor();
    onFormSubmit(handler: (event: SubmitEvent) => void): void;
    onFormUpdate(handler: (event: SubmitEvent) => void): void;
    getBrand(): string;
    getModel(): string;
    getCC(): string;
    getDescription(): string;
    getBrandUpdate(): string;
    getModelUpdate(): string;
    getCCUpdate(): string;
    getDescriptionUpdate(): string;
    getSelectedId(): number;
    setOutput(text: string): string;
    setBrandUpdate(text: string): string;
    setModelUpdate(text: string): string;
    setDescriptionUpdate(text: string): string;
    setCCUpdate(num: string): string;
    showRead(): void;
    clearForm(): void;
    clearFormUpdate(): void;
    showUpdate(): void;
    renderTable(motos: MotorcycleListInterface[]): void;
}
//# sourceMappingURL=motorcycleview.d.ts.map