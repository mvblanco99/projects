import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('API de Gestión de Proyectos')
    .setDescription('Documentación de la API para el sistema de gestión de proyectos y tareas.')
    .setVersion('1.0')
    .addTag('users') // <-- Aquí puedes añadir las etiquetas para tus controladores
    .addTag('projects')
    .addTag('tasks')
    .build()

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port, () => {
    console.log(`Server is running on: http://localhost:${port}`);
    console.log(`Swagger Docs available at: http://localhost:${port}/docs`);
  });
}
bootstrap();
