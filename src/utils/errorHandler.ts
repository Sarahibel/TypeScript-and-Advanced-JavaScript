export class NetworkError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "NetworkError";
    }
}
//created NetworkError class If the API responds with 
// an unsuccessful status the program can throw an error 
// with a name and message that help explain the problem