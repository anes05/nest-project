import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from 'nestjs-prisma';
import { BookmarkModule } from './bookmark/bookmark.module';



@Module({
  imports: [PrismaModule.forRoot(),AuthModule, UserModule, BookmarkModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
