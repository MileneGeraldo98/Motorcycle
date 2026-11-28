import type { MotorcycleController } from "../controllers/MotorcycleController";
import type { MotorcycleCreateInterface, MotorcycleListInterface } from "../views/motorcycleview";

export class MotorcycleService {
    async getAll() {
         const request = await fetch("http://localhost:3000/motorcycles",
            {
                method: "GET",
            });
        console.log(request)
        return await request.json()
}

    async postMotorcycle(motorcycle: MotorcycleCreateInterface){
        const request = await fetch("http://localhost:3000/motorcycles",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(motorcycle),
            });
        return request
    }

    async updateMotorcycle(id: number, dados: MotorcycleListInterface) {
        const response = await fetch(`http://localhost:3000/motorcycles/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },

                body:JSON.stringify(dados)
            });
            return response
    }


     async deleteMotorcycle(id: number) {
        const response = await fetch(`http://localhost:3000/motorcycles/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },

            });
            
            return response
    }
}
