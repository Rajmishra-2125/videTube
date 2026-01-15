class ApiResponse {
    constructor(statusCoode, data, message = "success"){
        this.statusCoode = statusCoode
        this.data = data
        this.message = message
        this.success = statusCoode < 400 
    }
}

export { ApiResponse }