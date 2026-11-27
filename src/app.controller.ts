import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './common/decorators/public.decorator';
import { IsAdminGuard } from './common/guards/is-admin.guard';

// Runs first, other guards will not be executed if this is set
// @Public()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @UseGuards(IsAdminGuard)
  @Get('v1/health')
  pingHealth(): { message: string } {
    return this.appService.getHello();
  }

  @Public()
  @Get('v2/health')
  pingHealth2(): { message: string } {
    return this.appService.getHello();
  }
}
