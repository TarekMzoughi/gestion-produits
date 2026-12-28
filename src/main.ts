import { NestFactory } from '@nestjs/core';
import * as dns from 'node:dns';
import { AppModule, ObserveInstrument } from './app.module';

dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  await app.listen(process.env.PORT ?? 3000);
  console.log(process.env.PORT);
}

bootstrap();
