import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { AuthModule } from './auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { ChannelModule } from './channel/channel.module';
import { VideoModule } from './video/video.module';
import { SupabaseModule } from './supabase/supabase.module';
import { CommentModule } from './comment/comment.module';
import { PubSubModule } from './pub-sub/pub-sub.module';

@Module({
  imports: [
    UserModule,
    ConfigModule.forRoot(),
    PrismaModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      subscriptions: {
        'graphql-ws': true
      },
      playground: true,
      graphiql: true,
    }),
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1d' },
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    ChannelModule,
    VideoModule,
    SupabaseModule,
    CommentModule,
    PubSubModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
