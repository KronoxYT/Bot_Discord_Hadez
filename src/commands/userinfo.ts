import { ChatInputCommandInteraction, EmbedBuilder, SlashCommandBuilder, Role } from 'discord.js';
import { Command } from '../types/command';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('userinfo')
        .setDescription('Muestra información sobre un usuario')
        .addUserOption(option =>
            option
                .setName('usuario')
                .setDescription('Usuario del que quieres ver información')
                .setRequired(false)
        ),
    
    async execute(interaction: ChatInputCommandInteraction) {
        const targetUser = interaction.options.getUser('usuario') || interaction.user;
        const member = interaction.guild?.members.cache.get(targetUser.id);
        
        if (!member) {
            await interaction.reply({ 
                content: '❌ No se pudo obtener información del miembro.', 
                ephemeral: true 
            });
            return;
        }
        
        const roles = member.roles.cache
            .filter((role: Role) => role.id !== interaction.guild?.id)
            .sort((a: Role, b: Role) => b.position - a.position)
            .map((role: Role) => role.toString())
            .slice(0, 10);
        
        const embed = new EmbedBuilder()
            .setColor(member.displayHexColor || '#5865F2')
            .setTitle(`📋 Información de ${targetUser.username}`)
            .setThumbnail(targetUser.displayAvatarURL({ size: 256 }))
            .addFields(
                { name: '👤 Usuario', value: targetUser.tag, inline: true },
                { name: '🆔 ID', value: targetUser.id, inline: true },
                { name: '📛 Apodo', value: member.nickname || 'Ninguno', inline: true },
                { name: '📅 Cuenta creada', value: `<t:${Math.floor(targetUser.createdTimestamp / 1000)}:D>`, inline: true },
                { name: '📥 Se unió al servidor', value: member.joinedAt ? `<t:${Math.floor(member.joinedAt.getTime() / 1000)}:D>` : 'Desconocido', inline: true },
                { name: '🤖 Bot', value: targetUser.bot ? 'Sí' : 'No', inline: true },
                { name: `🎭 Roles [${member.roles.cache.size - 1}]`, value: roles.length > 0 ? roles.join(', ') : 'Sin roles', inline: false }
            )
            .setFooter({ text: `Solicitado por ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() })
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    },
};

export default command;
