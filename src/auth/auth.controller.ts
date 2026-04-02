import { Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller('auth')
export class AuthController{
    constructor(private authService:AuthService){
    }

@Post('signup')
singup(){
    this.authService.signup();

}

@Post('signin')
signin(){
this.authService.signin();
}

}