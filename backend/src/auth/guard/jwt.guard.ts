import { AuthGuard } from "@nestjs/passport";
// jwtguard hedha radineh abstract khater kol 
// mara bech nokaadou nhotou string wkol tetsama weak 
export class JwtGuard extends AuthGuard('jwt') {
    constructor() {
        super();
    }
}