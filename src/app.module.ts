import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GitHubService } from './github.service';
import { GitHubController } from './github.controller';
import { FormEntryService } from './form-entry.service';
import { FormEntryController } from './form-entry.controller';
import { PrismaService } from './prisma.service';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, GitHubController, FormEntryController],
  providers: [AppService, GitHubService, FormEntryService, PrismaService],
})
export class AppModule {}
