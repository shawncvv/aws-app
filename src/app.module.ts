import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GitHubService } from './github.service';
import { GitHubController } from './github.controller';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, GitHubController],
  providers: [AppService, GitHubService],
})
export class AppModule {}
