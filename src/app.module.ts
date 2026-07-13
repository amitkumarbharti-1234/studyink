import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { NotebooksModule } from './modules/notebooks/notebooks.module';
import { PagesModule } from './modules/pages/pages.module';
import { StrokesModule } from './modules/strokes/strokes.module';
import { DevicesModule } from './modules/devices/devices.module';
import { SocketsModule } from './modules/sockets/sockets.module';
import { ExportsModule } from './modules/exports/exports.module';
import { SettingsModule } from './modules/settings/settings.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    PrismaModule,
    AuthModule,
    UsersModule,
    NotebooksModule,
    PagesModule,
    StrokesModule,
    DevicesModule,
    SocketsModule,
    ExportsModule,
    SettingsModule,
    NotificationsModule,
    HealthModule,
  ],
})
export class AppModule {}
