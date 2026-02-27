import {
  Controller,
  Get,
  Post,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // very simple login endpoint with one hardcoded user
  // this matches what the frontend expects (/auth/login)
  @Post('auth/login')
  login(@Body() payload: { email: string; password: string }) {
    const { email, password } = payload;
    const validEmail = 'user@example.com';
    const validPassword = 'secret';

    if (email === validEmail && password === validPassword) {
      return { user: { email } };
    }
    // Nest will send a 400 status, frontend will catch and alert
    throw new BadRequestException('Invalid credentials');
  }
}
