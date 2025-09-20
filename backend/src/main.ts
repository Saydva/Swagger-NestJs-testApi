import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

//swagger

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('simple API')
    .setDescription('The simple API description')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log('server started on port', process.env.PORT ?? 3000);
}
bootstrap();
