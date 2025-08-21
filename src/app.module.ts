import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { UsersModule } from './users/users.module';
import { Address } from './address/address.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'oracle',
      host: 'localhost',
      port: 1521,
      username: 'system',
      password: 'j76B4Yp8)eR6',
      sid: 'XE',
      entities: [User, Address],
      synchronize: true, // Set to false in production
    }),
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
