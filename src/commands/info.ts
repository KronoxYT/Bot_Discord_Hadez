import { ChatInputCommandInteraction, EmbedBuilder, SlashCommandBuilder } from 'discord.js';
import { Command } from '../types/command';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('info')
        .setDescription('Muestra información sobre el servidor o el bot')
        .addSubcommand(subcommand =>
            subcommand
                .setName('servidor')
                .setDescription('Información del servidor')
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('bot')
                .setDescription('Información del bot')
        ),
    
    async execute(interaction: ChatInputCommandInteraction) {
        const subcommand = interaction.options.getSubcommand();
        
        if (subcommand === 'servidor') {
            const guild = interaction.guild;
            if (!guild) {
                await interaction.reply({ 
                    content: '❌ Este comando solo puede ser usado en un servidor.', 
                    ephemeral: true 
                });
                return;
            }
            
            const embed = new EmbedBuilder()
                .setColor('#5865F2')
                .setTitle(`📊 Información de ${guild.name}`)
                .setThumbnail(guild.iconURL() || '')
                .addFields(
                    { name: '🆔 ID', value: guild.id, inline: true },
                    { name: '👑 Dueño', value: `<@${guild.ownerId}>`, inline: true },
                    { name: '👥 Miembros', value: guild.memberCount.toString(), inline: true },
                    { name: '📅 Creado', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D>`, inline: true },
                    { name: '💬 Canales', value: guild.channels.cache.size.toString(), inline: true },
                    { name: '🎭 Roles', value: guild.roles.cache.size.toString(), inline: true }
                )
                .setTimestamp();
            
            await interaction.reply({ embeds: [embed] });
            
        } else if (subcommand === 'bot') {
            const client = interaction.client;
            const uptime = process.uptime();
            const days = Math.floor(uptime / 86400);
            const hours = Math.floor(uptime / 3600) % 24;
            const minutes = Math.floor(uptime / 60) % 60;
            const seconds = Math.floor(uptime) % 60;
            
            const embed = new EmbedBuilder()
                .setColor('#5865F2')
                .setTitle('🤖 Información del Bot')
                .setThumbnail(client.user?.displayAvatarURL() || '')
                .addFields(
                    { name: '📛 Nombre', value: client.user?.username || 'N/A', inline: true },
                    { name: '🆔 ID', value: client.user?.id || 'N/A', inline: true },
                    { name: '📊 Servidores', value: client.guilds.cache.size.toString(), inline: true },
                    { name: '👥 Usuarios', value: client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0).toString(), inline: true },
                    { name: '📡 Ping', value: `${Math.round(client.ws.ping)}ms`, inline: true },
                    { name: '⏱️ Tiempo activo', value: `${days}d ${hours}h ${minutes}m ${seconds}s`, inline: true },
                    { name: '💻 Node.js', value: process.version, inline: true },
                    { name: '📦 Discord.js', value: 'v14.14.1', inline: true }
                )
                .setTimestamp();
            
            await interaction.reply({ embeds: [embed] });
        }
    },
};

export default command;
