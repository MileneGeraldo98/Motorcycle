export class MotorcycleService {
    async getAll() {
        const request = await fetch("http://localhost:3000/motorcycles", {
            method: "GET",
        });
        console.log(request);
        return await request.json();
    }
    async postMotorcycle(motorcycle) {
        const request = await fetch("http://localhost:3000/motorcycles", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(motorcycle),
        });
        return request;
    }
    async updateMotorcycle(id, dados) {
        const response = await fetch(`http://localhost:3000/motorcycles/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(dados)
        });
        return response;
    }
    async deleteMotorcycle(id) {
        const response = await fetch(`http://localhost:3000/motorcycles/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        });
        return response;
    }
}
//# sourceMappingURL=motorcycleService.js.map