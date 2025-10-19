require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

// Cargar todos los comandos
for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    
    if ('data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
        console.log(`✅ Comando preparado: ${command.data.name}`);
    } else {
        console.log(`⚠️  El comando en ${file} no tiene las propiedades requeridas.`);
    }
}

// Instancia REST
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

// Función para desplegar comandos
(async () => {
    try {
        console.log(`\n🔄 Iniciando actualización de ${commands.length} comandos slash...`);

        // Desplegar comandos globalmente o en un servidor específico
        if (process.env.GUILD_ID) {
            // Comandos para un servidor específico (más rápido para pruebas)
            const data = await rest.put(
                Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
                { body: commands },
            );
            console.log(`✅ ${data.length} comandos registrados exitosamente en el servidor de prueba.`);
        } else {
            // Comandos globales (tardan hasta 1 hora en propagarse)
            const data = await rest.put(
                Routes.applicationCommands(process.env.CLIENT_ID),
                { body: commands },
            );
            console.log(`✅ ${data.length} comandos registrados exitosamente de forma global.`);
            console.log('⏰ Los comandos globales pueden tardar hasta 1 hora en estar disponibles.');
        }
    } catch (error) {
        console.error('❌ Error al registrar comandos:', error);
    }
})();
