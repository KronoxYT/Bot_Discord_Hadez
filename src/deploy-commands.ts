import dotenv from 'dotenv';
import { REST, Routes } from 'discord.js';
import { readdirSync } from 'fs';
import { join } from 'path';
import { Command } from './types/command';

dotenv.config();

const commands: any[] = [];
const commandsPath = join(__dirname, 'commands');
const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js') || file.endsWith('.ts'));

// Cargar todos los comandos
for (const file of commandFiles) {
    const filePath = join(commandsPath, file);
    const command: Command = require(filePath).default || require(filePath);
    
    if (command.data && command.execute) {
        commands.push(command.data.toJSON());
        console.log(`✅ Comando preparado: ${command.data.name}`);
    } else {
        console.log(`⚠️  El comando en ${file} no tiene las propiedades requeridas.`);
    }
}

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;

if (!token || !clientId) {
    console.error('❌ Error: Faltan DISCORD_TOKEN o CLIENT_ID en las variables de entorno');
    process.exit(1);
}

// Instancia REST
const rest = new REST().setToken(token);

// Función para desplegar comandos
(async () => {
    try {
        console.log(`\n🔄 Iniciando actualización de ${commands.length} comandos slash...`);

        // Desplegar comandos globalmente o en un servidor específico
        if (process.env.GUILD_ID) {
            // Comandos para un servidor específico (más rápido para pruebas)
            const data = await rest.put(
                Routes.applicationGuildCommands(clientId, process.env.GUILD_ID),
                { body: commands },
            ) as any[];
            console.log(`✅ ${data.length} comandos registrados exitosamente en el servidor de prueba.`);
        } else {
            // Comandos globales (tardan hasta 1 hora en propagarse)
            const data = await rest.put(
                Routes.applicationCommands(clientId),
                { body: commands },
            ) as any[];
            console.log(`✅ ${data.length} comandos registrados exitosamente de forma global.`);
            console.log('⏰ Los comandos globales pueden tardar hasta 1 hora en estar disponibles.');
        }
    } catch (error) {
        console.error('❌ Error al registrar comandos:', error);
    }
})();
