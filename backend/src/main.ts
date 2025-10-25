import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import dotenvFlow from 'dotenv-flow';

async function bootstrap() {
  try {
    dotenvFlow.config({ silent: true });
    const app = await NestFactory.create(AppModule);
    app.enableCors({
      origin: true,
      credentials: true,
    });
    await app.listen(process.env.PORT ?? 8080, '0.0.0.0');
  } catch (err) {
    console.error('Failed to bootstrap the application:', err);
    process.exit(1);
  }
}

void bootstrap();
