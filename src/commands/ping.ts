import { ChatInputCommandInteraction, SlashCommandBuilder } from 'discord.js';
import { Command } from '../types/command';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Responde con Pong! y muestra la latencia del bot'),
    
    async execute(interaction: ChatInputCommandInteraction) {
        const sent = await interaction.reply({ 
            content: '🏓 Calculando latencia...', 
            fetchReply: true 
        });
        
        const latency = sent.createdTimestamp - interaction.createdTimestamp;
        const apiLatency = Math.round(interaction.client.ws.ping);
        
        await interaction.editReply(
            `🏓 Pong!\n` +
            `📶 Latencia del bot: ${latency}ms\n` +
            `📡 Latencia de la API: ${apiLatency}ms`
        );
    },
};

export default command;
